// lib/articles.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// ===== TYPES =====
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
}

// ===== CONFIG =====
const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');
const WORDS_PER_MINUTE = 200;
const EXCERPT_MAX_LENGTH = 160;

// ===== CACHE (untuk performa build) =====
let articlesCache: Article[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_TTL = 60 * 1000; // 1 menit (untuk dev mode)

// ===== UTILITIES =====
function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function extractExcerpt(content: string, maxLength: number = EXCERPT_MAX_LENGTH): string {
  // Remove frontmatter jika masih ada
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');
  
  // Remove headings, links, images, code blocks
  const cleanContent = withoutFrontmatter
    .replace(/^#+\s+.+$/gm, '') // Remove headings
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links -> text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '') // Remove images
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks
    .replace(/`([^`]+)`/g, '$1') // Inline code -> text
    .replace(/[*_~]/g, '') // Remove formatting
    .replace(/\n+/g, ' ') // Newlines -> space
    .trim();
  
  if (!cleanContent) return '';
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  // Cut at word boundary
  const truncated = cleanContent.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + '...';
}

function parseTags(tags: any): string[] {
  if (Array.isArray(tags)) {
    return tags.map(t => String(t).trim()).filter(t => t.length > 0);
  }
  if (typeof tags === 'string') {
    return tags.split(',').map(t => t.trim()).filter(t => t.length > 0);
  }
  return [];
}

function parseDate(date: any): string {
  if (!date) return new Date().toISOString().split('T')[0];
  
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return new Date().toISOString().split('T')[0];
  }
  
  return d.toISOString().split('T')[0];
}

// ===== CORE FUNCTIONS =====

/**
 * Parse single article file
 */
function parseArticle(filename: string): Article | null {
  try {
    const slug = filename.replace(/\.md$/, '');
    const fullPath = path.join(ARTICLES_DIR, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    // Skip draft articles
    if (data.draft === true) {
      return null;
    }
    
    // Skip unpublished articles
    if (data.published === false) {
      return null;
    }
    
    const tags = parseTags(data.tags);
    const date = parseDate(data.date || data.publishedAt);
    
    const excerpt = data.excerpt || 
                   data.description || 
                   extractExcerpt(content);
    
    const thumbnail = data.og_image || 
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
      category: data.category,
      draft: false,
    };
  } catch (error) {
    console.error(`[parseArticle] Error parsing ${filename}:`, error);
    return null;
  }
}

/**
 * Get all articles (with caching)
 */
export function getAllArticles(query?: string, category?: string): Article[] {
  // Check cache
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
    
    const articles: Article[] = [];
    
    for (const filename of mdFiles) {
      const article = parseArticle(filename);
      if (article) {
        articles.push(article);
      }
    }
    
    // Sort by date (newest first)
    articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    // Update cache
    articlesCache = articles;
    cacheTimestamp = now;
    
    return filterArticles(articles, query, category);
  } catch (error) {
    console.error('[getAllArticles] Error:', error);
    return [];
  }
}

/**
 * Filter articles by query and category
 */
function filterArticles(articles: Article[], query?: string, category?: string): Article[] {
  let filtered = [...articles];
  
  if (query) {
    const q = query.toLowerCase().trim();
    if (q) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.content.toLowerCase().includes(q) ||
        article.tags.some(tag => tag.toLowerCase().includes(q))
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

/**
 * Get single article by slug (SYNC untuk static export)
 */
export function getArticleBySlug(slug: string): Article | null {
  try {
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

/**
 * Get related articles (DETERMINISTIC - no random)
 */
export function getRelatedArticles(currentSlug: string, limit: number = 2): Article[] {
  const allArticles = getAllArticles();
  const currentArticle = allArticles.find(a => a.slug === currentSlug);
  
  if (!currentArticle) return [];
  
  // Priority 1: Same tags (sorted by date, newest first)
  const relatedByTag = allArticles
    .filter(article =>
      article.slug !== currentSlug &&
      article.tags.some(tag => currentArticle.tags.includes(tag))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
  
  // Priority 2: If not enough, add newest articles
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
}

/**
 * Get top articles (by date)
 */
export function getTopArticles(limit: number = 5): Article[] {
  const all = getAllArticles();
  return all.slice(0, limit);
}

/**
 * Get articles by tag
 */
export function getArticlesByTag(tag: string): Article[] {
  return getAllArticles().filter(article =>
    article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get articles by category
 */
export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter(article =>
    article.category?.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Clear cache (untuk dev mode)
 */
export function clearArticlesCache(): void {
  articlesCache = null;
  cacheTimestamp = 0;
}

/**
 * Get article count
 */
export function getArticleCount(): number {
  return getAllArticles().length;
}

/**
 * Check if article exists
 */
export function articleExists(slug: string): boolean {
  return getArticleBySlug(slug) !== null;
}