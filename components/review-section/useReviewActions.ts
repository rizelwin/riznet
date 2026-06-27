'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';

interface UseReviewActionsReturn {
  isSubmitting: boolean;
  submitReview: (rating: number, comment: string, deviceType?: string, userName?: string) => Promise<boolean>;
  voteReview: (reviewId: string, value: boolean) => Promise<void>;
}

export function useReviewActions(): UseReviewActionsReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();

  const submitReview = useCallback(async (
    rating: number,
    comment: string,
    deviceType?: string,
    userName?: string
  ): Promise<boolean> => {
    setIsSubmitting(true);

    try {
      const finalUserName = userName 
        || user?.user_metadata?.full_name 
        || user?.user_metadata?.name 
        || user?.email?.split('@')[0] 
        || 'Pelanggan';

      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          action: 'create_review',
          payload: {
            rating,
            comment,
            user_name: finalUserName,
            device_type: deviceType,
            page_path: window.location.pathname,
          },
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.error('[Review API Error]', err);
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
  }, [user]);

  const voteReview = useCallback(async (reviewId: string, value: boolean) => {
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          action: 'vote_review',
          payload: { review_id: reviewId, value },
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.error('[Vote API Error]', err);
        throw new Error(err.error || 'Gagal vote ulasan');
      }

      const data = await res.json();
      console.log('[Vote Result]', data);
    
      
    } catch (err: any) {
      console.error('Vote review error:', err);
      alert(err.message || 'Gagal vote ulasan');
    }
  }, []);

  return {
    isSubmitting,
    submitReview,
    voteReview,
  };
}