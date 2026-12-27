import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

export interface Review {
  id: string;
  user_id: string | null;
  user_name: string;
  user_email: string | null;
  rating: number;
  comment: string;
  device_type: string | null;
  page_path: string | null;
  is_verified: boolean;
  is_featured: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'spam';
  helpful_count: number;
  not_helpful_count: number;
  rejection_reason: string | null;
  reviewed_at: string | null;
  created_at: string;
  images?: ReviewImage[];
}

export interface ReviewImage {
  id: string;
  review_id: string;
  image_url: string;
  display_order: number;
}

export interface ReviewStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  avgRating: string;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data: { session } } = await supabase.auth.getSession();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
  };
}

export async function getPublicReviews(params?: {
  limit?: number;
  offset?: number;
  rating?: number;
  sort?: 'newest' | 'oldest' | 'helpful' | 'rating';
}): Promise<{ data: Review[]; count: number }> {
  const searchParams = new URLSearchParams();
  searchParams.set('action', 'list-public');
  if (params?.limit) searchParams.set('limit', params.limit.toString());
  if (params?.sort) searchParams.set('sort', params.sort);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/reviews-api?${searchParams}`,
    {
      headers: {
        'Content-Type': 'application/json',
      }
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch reviews');
  }

  return response.json();
}

export async function getAdminReviews(params?: {
  status?: 'all' | 'pending' | 'approved' | 'rejected' | 'spam';
  limit?: number;
}): Promise<{ data: Review[]; count: number }> {
  const headers = await getAuthHeaders();
  const searchParams = new URLSearchParams();
  searchParams.set('action', 'list-admin');
  if (params?.status) searchParams.set('status', params.status);
  if (params?.limit) searchParams.set('limit', params.limit.toString());

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/reviews-api?${searchParams}`,
    { headers }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch admin reviews');
  }

  return response.json();
}

export async function getReviewStats(): Promise<ReviewStats> {
  const headers = await getAuthHeaders();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/reviews-api?action=stats`,
    { headers }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch stats');
  }

  return response.json();
}

export async function voteReview(reviewId: string, voteType: 'helpful' | 'not_helpful'): Promise<{ helpful_count: number; not_helpful_count: number }> {
  const headers = await getAuthHeaders();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/reviews-api?action=vote`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ review_id: reviewId, vote_type: voteType }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to vote review');
  }

  return response.json();
}

export async function isReviewsEnabled(): Promise<boolean> {
  try {
    const { data } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'reviews_enabled')
      .single();
    
    return (data?.value as { enabled: boolean })?.enabled ?? true;
  } catch {
    return true;
  }
}

export const reviewActions = {
  voteReview,
  getPublicReviews,
  getAdminReviews,
  getReviewStats,
  isReviewsEnabled,
};