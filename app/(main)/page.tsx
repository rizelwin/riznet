import { Metadata } from 'next';
import HomeClient from './HomeClient';
import { getAllArticles } from '@/lib/articles';

const BASE_URL = 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Certified Electronics Repair & Enterprise Web Solutions | Riz.Net',
  description: 'ATEI-certified electronics repair and professional web development in Jakarta. Genuine OEM parts, 30-day warranty, 24/7 support. Free diagnostics & consultation.',
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: 'Riz.Net — Certified Electronics Repair & Web Solutions',
    description: 'ATEI-certified electronics repair and professional web development in Jakarta.',
    url: BASE_URL,
  },
};

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  tags?: string[];
  thumbnail?: string;
  readingTime?: number;
  author?: string;
  category?: string;
  badge?: string;
}

function getTrendingArticles(articles: Article[], limit: number = 4): Article[] {
  if (!articles || articles.length === 0) return [];
  
  const tagCount: Record<string, number> = {};
  
  articles.forEach(article => {
    if (article.tags && Array.isArray(article.tags)) {
      article.tags.forEach(tag => {
        tagCount[tag] = (tagCount[tag] || 0) + 1;
      });
    }
  });
  
  const trendingTags = Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag]) => tag);
  
  const scoredArticles = articles.map(article => {
    let score = 0;
    
    if (article.tags && Array.isArray(article.tags)) {
      article.tags.forEach(tag => {
        if (trendingTags.includes(tag)) {
          score += tagCount[tag];
        }
      });
    }
    
    if (article.date) {
      const daysSincePublish = (Date.now() - new Date(article.date).getTime()) / (1000 * 60 * 60 * 24);
      score += Math.max(0, 30 - daysSincePublish);
    }
    
    return { article, score };
  });
  
  return scoredArticles
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.article);
}

function getLatestArticles(articles: Article[], limit: number = 5): Article[] {
  if (!articles || articles.length === 0) return [];
  
  return [...articles]
    .filter(article => article.date)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export default function HomePage() {
  let allArticles: Article[] = [];
  
  try {
    const rawArticles = getAllArticles();
    
    if (Array.isArray(rawArticles)) {
      allArticles = rawArticles.map(article => ({
        id: article.id || article.slug || Math.random().toString(36),
        title: article.title || 'Untitled',
        slug: article.slug || '',
        excerpt: article.excerpt || '',
        date: article.date || new Date().toISOString(),
        tags: Array.isArray(article.tags) ? article.tags : [],
        thumbnail: article.thumbnail,
        readingTime: article.readingTime || 1,
        author: article.author,
        category: article.category,
        badge: article.badge,
      }));
    }
  } catch (error) {
    console.error('Error fetching articles:', error);
    allArticles = [];
  }

  const topArticles = getTrendingArticles(allArticles, 4);
  const latestNews = getLatestArticles(allArticles, 5);

  return <HomeClient topArticles={topArticles} latestNews={latestNews} />;
}