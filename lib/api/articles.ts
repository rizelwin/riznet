// lib/api/articles.ts
import { createClient } from '@/lib/supabase/client';

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  thumbnail?: string;
  tags: string[];
  views: number;
  shares?: number;
  likes?: number;
  is_published: boolean;
  published_at: string;
  author?: string;
  date: string;
  readingTime?: number;
}

export interface ArticleStatsData {
  views: number;
  shares: number;
  likes: number;
  comments: number;
}

const DEFAULT_STATS: ArticleStatsData = {
  views: 0,
  shares: 0,
  likes: 0,
  comments: 0,
};


export async function getArticles(filters?: {
  slug?: string;
  limit?: number;
  tags?: string[];
  offset?: number;
}): Promise<{ articles: Article[]; total?: number }> {
  const supabase = createClient();

  if (filters?.slug) {
    if (!filters.slug || typeof filters.slug !== 'string') {
      console.warn('[getArticles] Invalid slug format:', filters.slug);
      return { articles: [] };
    }

    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', filters.slug)
        .eq('is_published', true)
        .single();

      if (error || !data) {
        throw new Error('Article not found');
      }

      incrementViewCount(data.id, data.views ?? 0).catch((err) => {
        console.warn('[getArticles] Failed to increment view:', err?.message);
      });

      return { articles: [data] };
    } catch (err: any) {
      console.error('[getArticles] Error fetching single article:', err);
      return { articles: [] };
    }
  }

  try {
    let query = supabase
      .from('articles')
      .select('*', { count: 'exact' })
      .eq('is_published', true)
      .order('published_at', { ascending: false });

    if (filters?.tags?.length) {
      query = query.overlaps('tags', filters.tags);
    }

    if (filters?.limit) {
      query = query.limit(filters.limit);
    }

    if (filters?.offset) {
      const limit = filters.limit || 20;
      query = query.range(filters.offset, filters.offset + limit - 1);
    }

    const { data, error, count } = await query;

    if (error) {
      console.error('[getArticles] Error:', error);
      throw error;
    }

    return {
      articles: (data || []) as Article[],
      total: count ?? 0,
    };
  } catch (err: any) {
    console.error('[getArticles] Failed:', err);
    return { articles: [], total: 0 };
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!slug || typeof slug !== 'string') {
    console.warn('[getArticleBySlug] Invalid slug format:', slug);
    return null;
  }

  const supabase = createClient();

  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch (err: any) {
    console.warn('[getArticleBySlug] Error:', err?.message || err);
    return null;
  }
}


export async function getAllArticles(): Promise<Article[]> {
  const supabase = createClient();

  try {
    const { data, error } = await supabase
      .from('articles')
      .select('id, slug, title, published_at')
      .eq('is_published', true)
      .order('published_at', { ascending: false });

    if (error) {
      console.error('[getAllArticles] Error:', error);
      return [];
    }

    return (data || []) as Article[];
  } catch (err: any) {
    console.error('[getAllArticles] Failed:', err);
    return [];
  }
}


export async function getRelatedArticles(
  slug: string,
  limit: number = 2
): Promise<Article[]> {
  if (!slug || typeof slug !== 'string') {
    console.warn('[getRelatedArticles] Invalid slug format:', slug);
    return [];
  }

  const supabase = createClient();

  try {
    const { data: currentArticle, error: currentError } = await supabase
      .from('articles')
      .select('tags')
      .eq('slug', slug)
      .single();

    if (currentError || !currentArticle?.tags?.length) {
      const { data } = await supabase
        .from('articles')
        .select('*')
        .eq('is_published', true)
        .neq('slug', slug)
        .order('published_at', { ascending: false })
        .limit(limit);

      return (data || []) as Article[];
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('is_published', true)
      .neq('slug', slug)
      .overlaps('tags', currentArticle.tags)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error || !data?.length) {
      const { data: recentData } = await supabase
        .from('articles')
        .select('*')
        .eq('is_published', true)
        .neq('slug', slug)
        .order('published_at', { ascending: false })
        .limit(limit);

      return (recentData || []) as Article[];
    }

    return data as Article[];
  } catch (err: any) {
    console.error('[getRelatedArticles] Failed:', err);
    return [];
  }
}


export async function getArticleStats(slug: string): Promise<ArticleStatsData> {
  if (!slug || typeof slug !== 'string') {
    console.warn('[getArticleStats] Invalid slug format:', slug);
    return { ...DEFAULT_STATS };
  }

  const supabase = createClient();

  try {
    const { data: article, error: articleError } = await supabase
      .from('articles')
      .select('id, views, shares')
      .eq('slug', slug)
      .single();

    if (articleError || !article) {
      console.warn('[getArticleStats] Article not found:', slug);
      return { ...DEFAULT_STATS };
    }

    const [likesResult, commentsResult] = await Promise.all([
      supabase
        .from('article_likes')
        .select('*', { count: 'exact', head: true })
        .eq('article_id', article.id),
      supabase
        .from('comments')
        .select('*', { count: 'exact', head: true })
        .eq('page_path', `/${slug}`)
        .eq('is_approved', true)
        .eq('is_deleted', false),
    ]);

    const likesCount = likesResult.count ?? 0;
    const commentsCount = commentsResult.count ?? 0;

    const stats: ArticleStatsData = {
      views: article.views ?? 0,
      shares: article.shares ?? 0,
      likes: likesCount,
      comments: commentsCount,
    };

    return stats;
  } catch (err: any) {
    console.error('[getArticleStats] Critical error:', err);
    return { ...DEFAULT_STATS };
  }
}


export async function incrementViewCount(
  articleId: string,
  currentViews: number
): Promise<void> {
  if (!articleId) {
    console.warn('[incrementViewCount] Invalid articleId');
    return;
  }

  const supabase = createClient();

  try {
    const { error } = await supabase
      .from('articles')
      .update({ views: currentViews + 1 })
      .eq('id', articleId);

    if (error) {
      console.warn('[incrementViewCount] Failed:', error.message);
    }
  } catch (err: any) {
    console.warn('[incrementViewCount] Error:', err?.message || err);
  }
}

export async function incrementShareCount(slug: string): Promise<number> {
  if (!slug || typeof slug !== 'string') {
    console.warn('[incrementShareCount] Invalid slug format:', slug);
    return 0;
  }

  const supabase = createClient();

  try {
    const { data: article, error: articleError } = await supabase
      .from('articles')
      .select('id, shares')
      .eq('slug', slug)
      .single();

    if (articleError || !article) {
      console.warn('[incrementShareCount] Article not found:', slug);
      return 0;
    }

    const newShares = (article.shares ?? 0) + 1;

    const { error } = await supabase
      .from('articles')
      .update({ shares: newShares })
      .eq('id', article.id);

    if (error) {
      console.warn('[incrementShareCount] Update failed:', error.message);
      return article.shares ?? 0;
    }

    return newShares;
  } catch (err: any) {
    console.error('[incrementShareCount] Error:', err);
    return 0;
  }
}


export async function toggleArticleLike(
  slug: string,
  userId: string
): Promise<{ liked: boolean; count: number }> {
  if (!slug || typeof slug !== 'string' || !userId) {
    console.warn('[toggleArticleLike] Invalid slug or userId');
    return { liked: false, count: 0 };
  }

  const supabase = createClient();

  try {
    const { data: article, error: articleError } = await supabase
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .single();

    if (articleError || !article) {
      return { liked: false, count: 0 };
    }

    const { data: existingLike, error: likeError } = await supabase
      .from('article_likes')
      .select('id')
      .eq('article_id', article.id)
      .eq('user_id', userId)
      .maybeSingle();

    if (likeError && likeError.code !== 'PGRST116') {
      console.error('[toggleArticleLike] Error checking like:', likeError);
      return { liked: false, count: 0 };
    }

    if (existingLike) {
      const { error } = await supabase
        .from('article_likes')
        .delete()
        .eq('id', existingLike.id);

      if (error) {
        console.error('[toggleArticleLike] Unlike failed:', error.message);
        return { liked: true, count: 0 };
      }
    } else {
      const { error } = await supabase
        .from('article_likes')
        .insert({
          article_id: article.id,
          user_id: userId,
        });

      if (error) {
        console.error('[toggleArticleLike] Like failed:', error.message);
        return { liked: false, count: 0 };
      }
    }

    const { count, error: countError } = await supabase
      .from('article_likes')
      .select('*', { count: 'exact', head: true })
      .eq('article_id', article.id);

    if (countError) {
      console.error('[toggleArticleLike] Count error:', countError);
      return { liked: !existingLike, count: 0 };
    }

    return {
      liked: !existingLike,
      count: count ?? 0,
    };
  } catch (err: any) {
    console.error('[toggleArticleLike] Error:', err);
    return { liked: false, count: 0 };
  }
}

export async function hasUserLikedArticle(
  slug: string,
  userId: string
): Promise<boolean> {
  if (!slug || typeof slug !== 'string' || !userId) {
    return false;
  }

  const supabase = createClient();

  try {
    const { data: article, error: articleError } = await supabase
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .single();

    if (articleError || !article) return false;

    const { data: existingLike, error: likeError } = await supabase
      .from('article_likes')
      .select('id')
      .eq('article_id', article.id)
      .eq('user_id', userId)
      .maybeSingle();

    if (likeError && likeError.code !== 'PGRST116') {
      console.warn('[hasUserLikedArticle] Error:', likeError);
      return false;
    }

    return !!existingLike;
  } catch (err: any) {
    console.warn('[hasUserLikedArticle] Error:', err?.message || err);
    return false;
  }
}


export async function searchArticles(
  query: string,
  limit: number = 10
): Promise<Article[]> {
  if (!query || typeof query !== 'string') {
    return [];
  }

  const sanitizedQuery = query.replace(/[%_]/g, '').trim();
  if (!sanitizedQuery) {
    return [];
  }

  const supabase = createClient();

  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('is_published', true)
      .or(`title.ilike.%${sanitizedQuery}%,excerpt.ilike.%${sanitizedQuery}%,content.ilike.%${sanitizedQuery}%`)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('[searchArticles] Error:', error);
      return [];
    }

    return (data || []) as Article[];
  } catch (err: any) {
    console.error('[searchArticles] Failed:', err);
    return [];
  }
}


export async function getArticlesByTag(
  tag: string,
  limit: number = 20,
  offset: number = 0
): Promise<{ articles: Article[]; total: number }> {
  if (!tag || typeof tag !== 'string') {
    return { articles: [], total: 0 };
  }

  const supabase = createClient();

  try {
    const { data, error, count } = await supabase
      .from('articles')
      .select('*', { count: 'exact' })
      .eq('is_published', true)
      .contains('tags', [tag])
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('[getArticlesByTag] Error:', error);
      return { articles: [], total: 0 };
    }

    return {
      articles: (data || []) as Article[],
      total: count ?? 0,
    };
  } catch (err: any) {
    console.error('[getArticlesByTag] Failed:', err);
    return { articles: [], total: 0 };
  }
}