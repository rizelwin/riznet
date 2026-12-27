'use client';

import { useState, useEffect, useCallback } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { reviewActions } from '@/lib/api/reviews';
import { toast } from 'sonner';

interface HelpfulButtonProps {
  reviewId: string;
  initialCount?: number;
  onVoteChange?: (newCounts: { helpful: number; notHelpful: number }) => void;
}

export function HelpfulButton({ reviewId, initialCount = 0, onVoteChange }: HelpfulButtonProps) {
  const [loading, setLoading] = useState(false);
  const [userVote, setUserVote] = useState<'helpful' | 'not_helpful' | null>(null);
  const [helpfulCount, setHelpfulCount] = useState(initialCount);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    
    const stored = localStorage.getItem(`review_vote_${reviewId}`);
    if (stored === 'helpful' || stored === 'not_helpful') {
      setUserVote(stored);
    }
  }, [reviewId]);

  useEffect(() => {
    setHelpfulCount(initialCount);
  }, [initialCount]);

  const handleVote = useCallback(async (voteType: 'helpful' | 'not_helpful') => {
    if (loading) return;
    setLoading(true);

    try {
      const result = await reviewActions.voteReview(reviewId, voteType);
      
      if (userVote === voteType) {
        setUserVote(null);
        localStorage.removeItem(`review_vote_${reviewId}`);
        toast.info('Vote Anda dibatalkan');
      } else {
        setUserVote(voteType);
        localStorage.setItem(`review_vote_${reviewId}`, voteType);
        toast.success('Terima kasih atas feedback Anda');
      }

      if (result.helpful_count !== undefined) {
        setHelpfulCount(result.helpful_count);
      }
      
      onVoteChange?.({ 
        helpful: result.helpful_count ?? helpfulCount, 
        notHelpful: result.not_helpful_count ?? 0 
      });
    } catch (err: any) {
      toast.error('Gagal memperbarui vote', { 
        description: err.message || 'Silakan coba lagi' 
      });
    } finally {
      setLoading(false);
    }
  }, [reviewId, userVote, helpfulCount, loading, onVoteChange]);

  if (!hasMounted) {
    return (
      <div className="flex items-center gap-2">
        <button disabled className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-wait">
          <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>{initialCount}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleVote('helpful')}
        disabled={loading}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
          userVote === 'helpful'
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
        } disabled:opacity-50`}
      >
        <ThumbsUp className="w-4 h-4" fill={userVote === 'helpful' ? 'currentColor' : 'none'} />
        <span>Membantu ({helpfulCount})</span>
      </button>

      <button
        onClick={() => handleVote('not_helpful')}
        disabled={loading}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
          userVote === 'not_helpful'
            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
        } disabled:opacity-50`}
      >
        <ThumbsDown className="w-4 h-4" fill={userVote === 'not_helpful' ? 'currentColor' : 'none'} />
        <span>Tidak Membantu</span>
      </button>
    </div>
  );
}