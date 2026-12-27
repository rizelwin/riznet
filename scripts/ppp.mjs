// scripts/generate-articles-json.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ARTICLES_DIR = path.join(process.cwd(), 'content', 'articles');
const OUTPUT_FILE = path.join(process.cwd(), 'public', 'articles-data.json');

function estimateReadingTime(content) {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function extractExcerpt(content, maxLength = 160) {
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');
  
  const cleanContent = withoutFrontmatter
    .replace(/^#+\s+.+$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  
  if (!cleanContent) return '';
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  const truncated = cleanContent.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return (lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated) + '...';
}

function parseTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map(t => String(t).trim()).filter(t => t.length > 0);
  }
  if (typeof tags === 'string') {
    return tags.split(',').map(t => t.trim()).filter(t => t.length > 0);
  }
  return [];
}

function parseDate(date) {
  if (!date) return new Date().toISOString().split('T')[0];
  
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return new Date().toISOString().split('T')[0];
  }
  
  return d.toISOString().split('T')[0];
}

function parseArticle(filename) {
  try {
    const slug = filename.replace(/\.md$/, '');
    const fullPath = path.join(ARTICLES_DIR, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    if (data.draft === true || data.published === false) {
      return null;
    }
    
    const tags = parseTags(data.tags);
    const date = parseDate(data.date || data.publishedAt);
    
    const excerpt = data.excerpt || data.description || extractExcerpt(content);
    
    const thumbnail = data.og_image || data.thumbnail || `/og/${slug}.jpg`;
    
    return {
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
      category: data.category,
    };
  } catch (error) {
    console.error(`Error parsing ${filename}:`, error);
    return null;
  }
}

console.log(' Generating articles JSON...');

const filenames = fs.readdirSync(ARTICLES_DIR);
const mdFiles = filenames.filter(f => f.endsWith('.md'));

const articles = [];
for (const filename of mdFiles) {
  const article = parseArticle(filename);
  if (article) {
    articles.push(article);
  }
}

articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(articles, null, 2));

console.log(` Generated ${articles.length} articles to ${OUTPUT_FILE}`);