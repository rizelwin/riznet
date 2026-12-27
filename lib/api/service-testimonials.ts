import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

export interface ServiceTestimonial {
  id: string;
  booking_id: string;
  user_id: string | null;
  user_name: string;
  device_model: string | null;
  service_type: string | null;
  rating: number;
  comment: string;
  technician_name: string | null;
  is_verified: boolean;
  created_at: string;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data: { session } } = await supabase.auth.getSession();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
  };
}

export async function getPublicServiceTestimonials(limit: number = 30) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/service-testimonials?action=list&limit=${limit}`
  );
  
  if (!res.ok) throw new Error('Failed to fetch testimonials');
  const { data } = await res.json();
  return data || [];
}

export async function submitServiceTestimonial(payload: {
  booking_id: string;
  rating: number;
  comment: string;
  device_model?: string;
  service_type?: string;
  technician_name?: string;
}) {
  const headers = await getAuthHeaders();
  
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/service-testimonials?action=create`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to submit testimonial');
  }

  const { data } = await res.json();
  return data;
}

export async function deleteServiceTestimonial(id: string) {
  const headers = await getAuthHeaders();
  
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/service-testimonials?action=delete`,
    {
      method: 'DELETE',
      headers,
      body: JSON.stringify({ id }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to delete testimonial');
  }
}

export const serviceTestimonialActions = {
  getPublicServiceTestimonials,
  submitServiceTestimonial,
  deleteServiceTestimonial,
};