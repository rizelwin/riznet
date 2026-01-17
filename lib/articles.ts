// lib/articles.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Article {
  id: string;
  title: string;
  slug: string;
  tags: string[];
  date: string;
  excerpt: string;
  author: string;
  readingTime: number;
  badge?: string;
  thumbnail?: string;
  content: string;
}

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');

function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/**
  @param query
  @param category
 */
export function getAllArticles(query?: string, category?: string): Article[] {
  try {
    if (!fs.existsSync(ARTICLES_DIR)) {
      console.warn(`[getAllArticles] Directory not found: ${ARTICLES_DIR}`);
      return [];
    }

    const filenames = fs.readdirSync(ARTICLES_DIR);
    let articles = filenames
      .filter((f) => f.endsWith('.md'))
      .map((filename) => {
        const slug = filename.replace(/\.md$/, '');
        const fullPath = path.join(ARTICLES_DIR, filename);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);

        const tags = Array.isArray(data.tags)
          ? data.tags
          : typeof data.tags === 'string'
            ? data.tags.split(',').map((t: string) => t.trim())
            : [];

        const date = data.date
          ? new Date(data.date).toISOString().split('T')[0]
          : '2024-01-01';

        const excerpt =
          data.excerpt ||
          data.description ||
          (content
            .split('\n')
            .find((line) => line.trim().length > 30) || '')
            .slice(0, 160)
            .trim()
            .replace(/\n/g, ' ') + '...';

        const thumbnail =
          data.og_image ||
          data.thumbnail ||
          `/og/${slug}.jpg`;

        return {
          id: data.id || slug,
          title: data.title || slug.replace(/-/g, ' '),
          slug,
          tags,
          date,
          excerpt,
          author: data.author || 'RizelWinhaner',
          readingTime: data.readingTime
            ? Number(data.readingTime)
            : estimateReadingTime(content),
          badge: data.badge,
          thumbnail,
          content,
        } as Article;
      })
      .filter((article) =>
        (article as any).published === undefined ||
        (article as any).published !== false
      );

    if (query) {
      const q = query.toLowerCase().trim();
      if (q) {
        articles = articles.filter((article) =>
          article.title.toLowerCase().includes(q) ||
          article.excerpt.toLowerCase().includes(q) ||
          article.content.toLowerCase().includes(q) ||
          article.tags.some(tag => tag.toLowerCase().includes(q))
        );
      }
    }

    if (category) {
      const cat = category.trim();
      if (cat) {
        articles = articles.filter(article => article.tags.includes(cat));
      }
    }

    return articles.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch (error) {
    console.error('[getAllArticles] Error:', error);
    return [];
  }
}

export async function getTopArticles(limit = 5): Promise<Article[]> {
  const all = getAllArticles();
  return all.slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const fullPath = path.join(ARTICLES_DIR, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const tags = Array.isArray(data.tags)
      ? data.tags
      : typeof data.tags === 'string'
        ? data.tags.split(',').map((t: string) => t.trim())
        : [];

    const date = data.date
      ? new Date(data.date).toISOString().split('T')[0]
      : '2024-01-01';

    const excerpt = data.excerpt || data.description || '';

    const thumbnail =
      data.og_image ||
      data.thumbnail ||
      `/og/${slug}.jpg`;

    const article: Article = {
      id: data.id || slug,
      title: data.title || slug.replace(/-/g, ' '),
      slug,
      tags,
      date,
      excerpt,
      author: data.author || 'RizelWinhaner',
      readingTime: data.readingTime ? Number(data.readingTime) : estimateReadingTime(content),
      badge: data.badge,
      thumbnail,
      content,
    };

    return article;
  } catch (error) {
    console.error(`[getArticleBySlug] Error for slug "${slug}":`, error);
    return null;
  }
}

export function getRelatedArticles(currentSlug: string, limit = 2): Article[] {
  const allArticles = getAllArticles();
  const currentArticle = allArticles.find(a => a.slug === currentSlug);

  if (!currentArticle) return [];

  const relatedByTag = allArticles
    .filter(article =>
      article.slug !== currentSlug &&
      article.tags.some(tag => currentArticle.tags.includes(tag))
    )
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);

  if (relatedByTag.length < limit) {
    const remaining = limit - relatedByTag.length;
    const newest = allArticles
      .filter(article =>
        article.slug !== currentSlug &&
        !relatedByTag.some(r => r.slug === article.slug)
      )
      .slice(0, remaining);
    relatedByTag.push(...newest);
  }

  return relatedByTag;
}