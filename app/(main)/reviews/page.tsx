import type { Metadata } from 'next';
import { ReviewsClient } from './ReviewsClient';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Ulasan Pelanggan - Riz.Net Official',
  description: 'Baca ulasan dari pelanggan kami tentang layanan servis phone & laptop. Rating, review, dan pengalaman nyata dari pengguna.',
  keywords: ['review', 'ulasan', 'testimoni', 'rating', 'servis', 'phone', 'laptop', 'riznet'],
  openGraph: {
    title: 'Ulasan Pelanggan - Riz.Net Official',
    description: 'Baca ulasan dari pelanggan kami tentang layanan servis phone & laptop.',
    type: 'website',
  },
};

export default async function ReviewsPage() {
  const supabase = await createClient();

  const { data: settingData } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'reviews_enabled')
    .single();

  const isReviewsEnabled = settingData?.value?.enabled ?? true;

  let initialReviews = [];
  if (isReviewsEnabled) {
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(50);
    
    initialReviews = data || [];
  }

  return (
    <ReviewsClient 
      initialReviews={initialReviews} 
      isReviewsEnabled={isReviewsEnabled} 
    />
  );
}