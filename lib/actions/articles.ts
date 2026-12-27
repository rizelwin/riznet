'use server';

import { createClient } from '@/lib/supabase/server';

export async function incrementArticleViewsAction(slug: string) {
  try {
    const supabase = await createClient();
    
    const { error } = await supabase.rpc('increment_article_views', { 
      article_slug: slug 
    });

    if (error) {
      console.error('Error incrementing views:', error);
      return { success: false };
    }

    return { success: true };
  } catch (error) {
    console.error('Failed to increment views:', error);
    return { success: false };
  }
}

export async function getTopArticlesAction(limit: number = 6) {
  try {
    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('articles')
      .select('id, title, slug, views, category, created_at')
      .order('views', { ascending: false })
      .limit(limit);

    if (error) throw error;

    const formattedData = data?.map((article, index) => ({
      id: article.id,
      title: article.title,
      slug: article.slug,
      views: article.views || 0,
      change: index === 0 ? 5.2 : (Math.random() * 5).toFixed(2), 
      category: article.category || 'General',
      icon: article.category?.toLowerCase().includes('linux') ? '' : 
            article.category?.toLowerCase().includes('windows') ? '' : ''
    })) || [];

    return { success: true, data: formattedData };
  } catch (error) {
    console.error('Failed to fetch top articles:', error);
    return { success: false, data: [] };
  }
}

export const articleActions = {
  incrementViews: incrementArticleViewsAction,
  getTopArticles: getTopArticlesAction,
};