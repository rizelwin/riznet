//components/review-section/useReviewActions.ts
'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { createClient } from '@/lib/supabase/client';

interface UseReviewActionsReturn {
  isSubmitting: boolean;
  submitReview: (rating: number, comment: string, deviceType?: string, userName?: string) => Promise<boolean>;
  voteReview: (reviewId: string, value: boolean) => Promise<any>;
}

export function useReviewActions(): UseReviewActionsReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, profile } = useAuth();
  const supabase = createClient();

  const getAuthHeaders = async (): Promise<Record<string, string>> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
      };
    }
    return {
      'Content-Type': 'application/json',
    };
  };

  const submitReview = useCallback(async (
    rating: number,
    comment: string,
    deviceType?: string,
    userName?: string
  ): Promise<boolean> => {
    setIsSubmitting(true);

    try {
      const headers = await getAuthHeaders();

      const finalUserName = userName 
        || profile?.full_name 
        || profile?.username
        || (user?.user_metadata?.full_name as string)
        || (user?.user_metadata?.name as string)
        || user?.email?.split('@')[0] 
        || 'Pelanggan';

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/interactions`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            action: 'create_review',
            payload: {
              rating,
              comment,
              user_name: finalUserName,
              user_id: user?.id,
              device_type: deviceType,
              page_path: window.location.pathname,
            },
          }),
        }
      );

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(err.error || 'Gagal mengirim ulasan');
      }

      return true;
    } catch (err: any) {
      console.error('Submit review error:', err);
      alert(err.message || 'Gagal mengirim ulasan');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [user, profile, supabase]);

  const voteReview = useCallback(async (reviewId: string, value: boolean) => {
    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/interactions`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            action: 'vote_review',
            payload: { 
              review_id: reviewId, 
              value,
              user_id: user?.id,
            },
          }),
        }
      );

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(err.error || 'Gagal vote ulasan');
      }

      const data = await response.json();
      return data;
    } catch (err: any) {
      console.error('Vote review error:', err);
      throw err;
    }
  }, [user, supabase]);

  return {
    isSubmitting,
    submitReview,
    voteReview,
  };
}