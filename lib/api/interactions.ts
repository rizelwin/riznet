import { createClient } from '@/lib/supabase/client';

export async function interact(action: string, payload: any): Promise<any> {
  const supabase = createClient();
  
  let accessToken: string | undefined;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    accessToken = session?.access_token;
  } catch {
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/interactions`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({ action, payload }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      let errorData = { error: 'Unknown error' };
      try {
        errorData = JSON.parse(errorText);
      } catch {
      }
      throw new Error(errorData.error || `HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(`[Interact Error] ${action}:`, error);
    throw error;
  }
}

export const articleActions = {
  getStats: async (slug: string) => {
    const baseStats = await interact('get_article_stats', { slug });
    const supabase = createClient();
    const { count } = await supabase
      .from('article_comments')
      .select('*', { count: 'exact', head: true })
      .eq('page_path', `/${slug}`)
      .eq('is_deleted', false);

    return {
      ...baseStats,
      comments: count ?? 0,
    };
  },
  
  incrementViews: (slug: string) =>
    interact('increment_article_views', { slug }),
  
  share: (slug: string, platform: string = 'unknown') =>
    interact('share_article', { slug, platform }),
  
  like: (slug: string, value: boolean = true) =>
    interact('like_article', { slug, value }),
  
  getUserVote: (slug: string) =>
    interact('get_user_article_vote', { slug }),
};