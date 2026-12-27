// lib/hooks/useSubscriberAndReviewCount.ts
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export interface SubscriberData {
  count: number;
  profile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

export interface CountsData {
  subscribers: number;
  reviews: number;
  profile: SubscriberData['profile'];
}

export function useSubscriberAndReviewCount() {
  const [data, setData] = useState<CountsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const subRes = await fetch('/api/subscribers');
        if (!subRes.ok) throw new Error('Gagal mengambil data subscriber');
        const subData: SubscriberData = await subRes.json();

        const supabase = createClient();
        const { count, error: reviewError } = await supabase
          .from('reviews')
          .select('*', { count: 'exact', head: true });

        if (reviewError) throw new Error('Gagal mengambil jumlah ulasan');

        const reviewCount = count || 0;

        setData({
          subscribers: subData.count,
          reviews: reviewCount,
          profile: subData.profile,
        });
      } catch (err) {
        console.error('Fetch counts error:', err);
        setError(err instanceof Error ? err.message : 'Terjadi kesalahan tak dikenal');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}