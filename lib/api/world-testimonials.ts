import { createClient } from '@/lib/supabase/client';

export interface WorldTestimonial {
  id: string;
  user_name: string;
  user_email: string | null;
  rating: number;
  comment: string;
  device_model: string | null;
  service_type: string | null;
  photos: string[] | null;
  is_verified: boolean;
  created_at: string;
}

export async function getPublicWorldTestimonials(limit: number = 50): Promise<WorldTestimonial[]> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('world_testimonials')
    .select('*')
    .eq('is_verified', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching world testimonials:', error);
    return [];
  }

  return data || [];
}