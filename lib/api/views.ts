// lib/supabase/views.ts
import { createClient } from '@/lib/supabase/client';

export async function incrementView(pagePath: string): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.rpc('increment_page_view', { 
    page_path: pagePath 
  });

  if (error) {
    console.warn('Failed to increment view:', error.message);
  }
}

export async function getViewCount(pagePath: string): Promise<number> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('page_views')
    .select('view_count')
    .eq('page_path', pagePath)
    .single();

  if (error) return 0;
  return data?.view_count || 0;
}