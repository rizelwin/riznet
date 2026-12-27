import { createClient } from '@/lib/supabase/client'

export async function incrementView(pagePath: string): Promise<void> {
  const supabase = createClient()

  const { error } = await supabase
    .from('page_views')
    .upsert(
      { 
        page_path: pagePath, 
        view_count: 1,
        updated_at: new Date().toISOString()
      },
      { 
        onConflict: 'page_path',
        ignoreDuplicates: false
      }
    )

  if (error) {
    console.warn('Failed to increment view:', error.message)
  }
}

export async function getViewCount(pagePath: string): Promise<number> {
  const supabase = createClient()

  const { data, error } = await supabase
    .from('page_views')
    .select('view_count')
    .eq('page_path', pagePath)
    .single()

  if (error) {
    console.warn('Failed to get view count:', error.message)
    return 0
  }
  
  return data?.view_count || 0
}