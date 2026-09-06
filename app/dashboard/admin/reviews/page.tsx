import { createClient } from '@/lib/supabase/server';
import { ReviewsClient } from './ReviewsClient';

export default async function AdminReviewsPage() {
  const supabase = await createClient();

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);

  return <ReviewsClient initialReviews={reviews || []} />;
}