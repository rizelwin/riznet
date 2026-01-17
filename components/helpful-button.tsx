// components/helpful-button.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface HelpfulButtonProps {
  reviewId: string;
  userId?: string | null;
}

export function HelpfulButton({ reviewId, userId }: HelpfulButtonProps) {
  const [loading, setLoading] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    if (!userId) {
      setHasVoted(false);
      setShowSuccess(false);
      return;
    }

    let isMounted = true;

    const fetchVote = async () => {
      try {
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase
          .from('review_votes')
          .select('id')
          .eq('review_id', reviewId)
          .eq('user_id', userId)
          .single();

        if (isMounted) {
          setHasVoted(!!data && !error);
        }
      } catch (err) {
        if (isMounted) {
          console.warn('Failed to fetch vote status:', err);
        }
      }
    };

    fetchVote();

    return () => {
      isMounted = false;
    };
  }, [reviewId, userId]);

  const toggleHelpful = useCallback(async () => {
    if (!userId) {
      setError('Login diperlukan untuk memberi tanggapan.');
      setTimeout(() => setError(null), 3000);
      return;
    }

    setLoading(true);
    const prevState = hasVoted;
    setHasVoted(!prevState);

    try {
      const supabase = getSupabaseBrowserClient();
      if (prevState) {
        const { error } = await supabase
          .from('review_votes')
          .delete()
          .eq('review_id', reviewId)
          .eq('user_id', userId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('review_votes')
          .insert({ review_id: reviewId, user_id: userId });
        if (error) throw error;
      }


      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err: any) {
      setHasVoted(prevState);
      setError('Gagal menyimpan tanggapan. Coba lagi.');
      setTimeout(() => setError(null), 3000);
      console.error('HelpfulButton error:', err.message);
    } finally {
      setLoading(false);
    }
  }, [reviewId, userId, hasVoted]);

  if (!hasMounted) {
    return (
      <button
        disabled
        aria-hidden="true"
        className="px-3 py-1.5 text-sm rounded bg-gray-200 text-gray-500 cursor-default"
      >
        ...
      </button>
    );
  }

  return (
    <div className="flex flex-col items-start">
      <button
        onClick={toggleHelpful}
        disabled={loading}
        aria-busy={loading}
        aria-label={
          hasVoted
            ? 'Batalkan tanggapan: sudah membantu'
            : 'Beri tanggapan: apakah ulasan ini membantu?'
        }
        className={`
          flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-colors
          disabled:opacity-80 disabled:cursor-not-allowed
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
          ${
            hasVoted
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus-visible:outline-blue-500'
              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 focus-visible:outline-gray-400'
          }
        `}
      >
        {loading ? (
          <span aria-hidden="true"></span>
        ) : hasVoted ? (
          <>
            <span aria-hidden="true">✓</span>
            Sudah membantu
          </>
        ) : (
          <>
            <span aria-hidden="true">✓</span>
            Membantu?
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-1.5 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded"
        >
          {error}
        </div>
      )}

      {showSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mt-1.5 text-xs text-green-600"
        >
          Terima kasih atas tanggapan Anda.
        </div>
      )}
    </div>
  );
}