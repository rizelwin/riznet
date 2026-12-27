import { getAllArticles } from './articles';

export interface TrendingTopic {
  tag: string;
  count: number;
  growth?: number;
}

export function getTrendingTopics(limit: number = 10): TrendingTopic[] {
  const articles = getAllArticles();
  const tagCount: Record<string, number> = {};
  const now = Date.now();
  const thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1000);
  
  articles.forEach(article => {
    const articleDate = new Date(article.date || article.date).getTime();
    if (articleDate >= thirtyDaysAgo) {
      article.tags.forEach(tag => {
        tagCount[tag] = (tagCount[tag] || 0) + 1;
      });
    }
  });

  return Object.entries(tagCount)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getSearchSuggestions(query: string): string[] {
  const articles = getAllArticles();
  const allTags = new Set<string>();
  const allTitles = articles.map(a => a.title.toLowerCase());
  
  articles.forEach(a => a.tags.forEach(t => allTags.add(t)));
  
  const lowerQuery = query.toLowerCase();
  
  const tagMatches = Array.from(allTags).filter(tag =>
    tag.toLowerCase().includes(lowerQuery)
  );
  
  const titleMatches = articles
    .filter(a => a.title.toLowerCase().includes(lowerQuery))
    .map(a => a.title)
    .slice(0, 5);
  
  return [...tagMatches.slice(0, 5), ...titleMatches];
}