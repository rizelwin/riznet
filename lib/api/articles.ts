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
  is_published: boolean;
  published_at: string;
  author?: string;
  date: string;
}

/**
 * Get articles with optional filters
 */
export async function getArticles(filters?: {
  slug?: string;
  limit?: number;
  tags?: string[];
  offset?: number;
}): Promise<{ articles: Article[]; total?: number }> {
  const supabase = createClient();

  // Single article by slug
  if (filters?.slug) {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', filters.slug)
      .eq('is_published', true)
      .single();

    if (error || !data) {
      throw new Error('Article not found');
    }

    // Increment view count (fire-and-forget)
    supabase
      .from('articles')
      .update({ views: (data.views ?? 0) + 1 })
      .eq('id', data.id)
      .then();

    return { articles: [data] };
  }

  // List articles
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
    query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1);
  }

  const { data, error, count } = await query;

  if (error) throw error;

  return {
    articles: data || [],
    total: count ?? 0,
  };
}

/**
 * Get article by slug (for SSG/SSR)
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error || !data) return null;
  return data;
}