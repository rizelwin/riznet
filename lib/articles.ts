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
  category?: string;
  draft?: boolean;
  published?: boolean;
  description?: string;
  ogImage?: string;
  featured?: boolean;
}

export interface ArticleStats {
  total: number;
  published: number;
  drafts: number;
  categories: Record<string, number>;
  tags: Record<string, number>;
}

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');
const WORDS_PER_MINUTE = 200;
const EXCERPT_MAX_LENGTH = 160;

let articlesCache: Article[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_TTL = 60 * 1000;


function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function extractExcerpt(content: string, maxLength: number = EXCERPT_MAX_LENGTH): string {
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');
  
  const cleanContent = withoutFrontmatter
    .replace(/^#+\s+.+$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  if (!cleanContent) return '';
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  const truncated = cleanContent.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + '...';
}

function parseTags(tags: any): string[] {
  if (Array.isArray(tags)) {
    return tags
      .map(t => String(t).trim())
      .filter(t => t.length > 0);
  }
  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);
  }
  return [];
}

function parseDate(date: any): string {
  if (!date) return new Date().toISOString().split('T')[0];
  
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    console.warn(`[parseDate] Invalid date: ${date}`);
    return new Date().toISOString().split('T')[0];
  }
  
  return d.toISOString().split('T')[0];
}

function validateSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}


function parseArticle(filename: string): Article | null {
  try {
    const slug = filename.replace(/\.md$/, '');
    
    if (!validateSlug(slug)) {
      console.warn(`[parseArticle] Invalid slug format: ${slug}`);
    }
    
    const fullPath = path.join(ARTICLES_DIR, filename);
    
    if (!fs.existsSync(fullPath)) {
      console.warn(`[parseArticle] File not found: ${fullPath}`);
      return null;
    }
    
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    if (data.draft === true || data.published === false) {
      return null;
    }
    
    if (!data.title) {
      console.warn(`[parseArticle] Missing title in ${filename}`);
      return null;
    }
    
    const tags = parseTags(data.tags);
    const date = parseDate(data.date || data.publishedAt);
    
    const excerpt = data.excerpt || 
                   data.description || 
                   extractExcerpt(content);
    
    const thumbnail = data.og_image || 
                     data.ogImage ||
                     data.thumbnail || 
                     `/og/${slug}.webp`;
    
    return {
      id: data.id || slug,
      title: data.title,
      slug,
      tags,
      date,
      excerpt,
      author: data.author || 'Rizel Winhaner',
      readingTime: data.readingTime 
        ? Number(data.readingTime) 
        : estimateReadingTime(content),
      badge: data.badge,
      thumbnail,
      content,
      category: data.category,
      draft: false,
      published: true,
      description: data.description || excerpt,
      ogImage: thumbnail,
      featured: data.featured === true,
    };
  } catch (error) {
    console.error(`[parseArticle] Error parsing ${filename}:`, error);
    return null;
  }
}

export function getAllArticles(query?: string, category?: string): Article[] {
  const now = Date.now();
  
  if (articlesCache && (now - cacheTimestamp) < CACHE_TTL) {
    return filterArticles(articlesCache, query, category);
  }
  
  try {
    if (!fs.existsSync(ARTICLES_DIR)) {
      console.warn(`[getAllArticles] Directory not found: ${ARTICLES_DIR}`);
      articlesCache = [];
      cacheTimestamp = now;
      return [];
    }
    
    const filenames = fs.readdirSync(ARTICLES_DIR);
    const mdFiles = filenames.filter(f => f.endsWith('.md'));
    
    if (mdFiles.length === 0) {
      console.warn(`[getAllArticles] No markdown files found in ${ARTICLES_DIR}`);
      articlesCache = [];
      cacheTimestamp = now;
      return [];
    }
    
    const articles: Article[] = [];
    
    for (const filename of mdFiles) {
      const article = parseArticle(filename);
      if (article) {
        articles.push(article);
      }
    }
    
    articles.sort((a, b) => {
      const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateDiff !== 0) return dateDiff;
      return a.title.localeCompare(b.title);
    });
    
    articlesCache = articles;
    cacheTimestamp = now;
    
    return filterArticles(articles, query, category);
  } catch (error) {
    console.error('[getAllArticles] Error:', error);
    return [];
  }
}

function filterArticles(articles: Article[], query?: string, category?: string): Article[] {
  let filtered = [...articles];
  
  if (query) {
    const q = query.toLowerCase().trim();
    if (q) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.content.toLowerCase().includes(q) ||
        article.tags.some(tag => tag.toLowerCase().includes(q)) ||
        article.author.toLowerCase().includes(q)
      );
    }
  }
  
  if (category) {
    const cat = category.trim().toLowerCase();
    if (cat) {
      filtered = filtered.filter(article =>
        article.category?.toLowerCase() === cat ||
        article.tags.some(tag => tag.toLowerCase() === cat)
      );
    }
  }
  
  return filtered;
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    if (!slug || typeof slug !== 'string') {
      console.warn('[getArticleBySlug] Invalid slug provided');
      return null;
    }
    
    const filename = `${slug}.md`;
    const fullPath = path.join(ARTICLES_DIR, filename);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }
    
    const article = parseArticle(filename);
    return article;
  } catch (error) {
    console.error(`[getArticleBySlug] Error for slug "${slug}":`, error);
    return null;
  }
}

export function getRelatedArticles(currentSlug: string, limit: number = 4): Article[] {
  try {
    const allArticles = getAllArticles();
    const currentArticle = allArticles.find(a => a.slug === currentSlug);
    
    if (!currentArticle) return [];
    
    const relatedByTag = allArticles
      .filter(article =>
        article.slug !== currentSlug &&
        article.tags.some(tag => currentArticle.tags.includes(tag))
      )
      .sort((a, b) => {
        const aMatches = a.tags.filter(tag => currentArticle.tags.includes(tag)).length;
        const bMatches = b.tags.filter(tag => currentArticle.tags.includes(tag)).length;
        if (bMatches !== aMatches) return bMatches - aMatches;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      })
      .slice(0, limit);
    
    if (relatedByTag.length < limit) {
      const remaining = limit - relatedByTag.length;
      const newest = allArticles
        .filter(article =>
          article.slug !== currentSlug &&
          !relatedByTag.some(r => r.slug === article.slug)
        )
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, remaining);
      
      relatedByTag.push(...newest);
    }
    
    return relatedByTag;
  } catch (error) {
    console.error(`[getRelatedArticles] Error for slug "${currentSlug}":`, error);
    return [];
  }
}

export function getTopArticles(limit: number = 5): Article[] {
  const all = getAllArticles();
  return all.slice(0, limit);
}

export function getFeaturedArticles(limit: number = 3): Article[] {
  const all = getAllArticles();
  const featured = all.filter(a => a.featured === true);
  
  if (featured.length < limit) {
    const remaining = limit - featured.length;
    const newest = all
      .filter(a => !a.featured)
      .slice(0, remaining);
    return [...featured, ...newest].slice(0, limit);
  }
  
  return featured.slice(0, limit);
}

export function getArticlesByTag(tag: string): Article[] {
  if (!tag) return [];
  
  return getAllArticles().filter(article =>
    article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

export function getArticlesByCategory(category: string): Article[] {
  if (!category) return [];
  
  return getAllArticles().filter(article =>
    article.category?.toLowerCase() === category.toLowerCase()
  );
}

export function getArticlesByDateRange(startDate: string, endDate: string): Article[] {
  try {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    
    if (isNaN(start) || isNaN(end)) {
      console.warn('[getArticlesByDateRange] Invalid date range');
      return [];
    }
    
    return getAllArticles().filter(article => {
      const articleDate = new Date(article.date).getTime();
      return articleDate >= start && articleDate <= end;
    });
  } catch (error) {
    console.error('[getArticlesByDateRange] Error:', error);
    return [];
  }
}

export function getArticlesByAuthor(author: string): Article[] {
  if (!author) return [];
  
  return getAllArticles().filter(article =>
    article.author.toLowerCase().includes(author.toLowerCase())
  );
}

export function searchArticles(query: string, limit: number = 10): Article[] {
  if (!query || query.trim().length === 0) return [];
  
  return getAllArticles(query).slice(0, limit);
}


export function clearArticlesCache(): void {
  articlesCache = null;
  cacheTimestamp = 0;
}

export function getArticleCount(): number {
  return getAllArticles().length;
}

export function articleExists(slug: string): boolean {
  return getArticleBySlug(slug) !== null;
}

export function getArticleStats(): ArticleStats {
  const allArticles = getAllArticles();
  
  const categories: Record<string, number> = {};
  const tags: Record<string, number> = {};
  
  allArticles.forEach(article => {
    if (article.category) {
      categories[article.category] = (categories[article.category] || 0) + 1;
    }
    
    article.tags.forEach(tag => {
      tags[tag] = (tags[tag] || 0) + 1;
    });
  });
  
  return {
    total: allArticles.length,
    published: allArticles.filter(a => a.published).length,
    drafts: 0,
    categories,
    tags,
  };
}

export function getAllTags(): string[] {
  const stats = getArticleStats();
  return Object.keys(stats.tags).sort();
}

export function getAllCategories(): string[] {
  const stats = getArticleStats();
  return Object.keys(stats.categories).sort();
}

export function getMostUsedTags(limit: number = 10): Array<{ tag: string; count: number }> {
  const stats = getArticleStats();
  
  return Object.entries(stats.tags)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getLatestArticles(limit: number = 10): Article[] {
  return getAllArticles().slice(0, limit);
}

export function getOldestArticles(limit: number = 10): Article[] {
  return getAllArticles().sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  ).slice(0, limit);
}

export function getRandomArticles(limit: number = 5): Article[] {
  const all = getAllArticles();
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, limit);
}

export function getArticleByIndex(index: number): Article | null {
  const all = getAllArticles();
  if (index < 0 || index >= all.length) return null;
  return all[index];
}

export function getPreviousArticle(currentSlug: string): Article | null {
  const all = getAllArticles();
  const currentIndex = all.findIndex(a => a.slug === currentSlug);
  
  if (currentIndex === -1 || currentIndex === 0) return null;
  return all[currentIndex - 1];
}

export function getNextArticle(currentSlug: string): Article | null {
  const all = getAllArticles();
  const currentIndex = all.findIndex(a => a.slug === currentSlug);
  
  if (currentIndex === -1 || currentIndex === all.length - 1) return null;
  return all[currentIndex + 1];
}

export function validateArticle(article: Partial<Article>): boolean {
  if (!article.title || article.title.trim().length === 0) return false;
  if (!article.slug || !validateSlug(article.slug)) return false;
  if (!article.date || isNaN(new Date(article.date).getTime())) return false;
  if (!article.content || article.content.trim().length === 0) return false;
  
  return true;
}

export function generateArticleSlug(title: string): string {
  return generateSlug(title);
}

export function getArticleWordCount(slug: string): number {
  const article = getArticleBySlug(slug);
  if (!article) return 0;
  
  return article.content.trim().split(/\s+/).length;
}

export function getAverageReadingTime(): number {
  const all = getAllArticles();
  if (all.length === 0) return 0;
  
  const totalTime = all.reduce((sum, article) => sum + article.readingTime, 0);
  return Math.round(totalTime / all.length);
}