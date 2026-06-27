'use client';

import { useState, useEffect, useCallback } from 'react';
import { ThumbsUp } from 'lucide-react';

interface HelpfulButtonProps {
  reviewId: string;
  initialCount: number;
  onVoteChange?: (newCount: number) => void;
}

export function HelpfulButton({ reviewId, initialCount, onVoteChange }: HelpfulButtonProps) {
  const [loading, setLoading] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(initialCount);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const votedReviews = JSON.parse(localStorage.getItem('votedReviews') || '[]');
    setHasVoted(votedReviews.includes(reviewId));
  }, [reviewId]);

  useEffect(() => {
    setHelpfulCount(initialCount);
  }, [initialCount]);

  const toggleVote = useCallback(async () => {
    if (loading) return;

    setLoading(true);
    const previousState = hasVoted;
    const previousCount = helpfulCount;


    setHasVoted(!previousState);
    setHelpfulCount(previousState ? helpfulCount - 1 : helpfulCount + 1);

    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'vote_review',
          payload: {
            review_id: reviewId,
            value: !previousState,
          },
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to vote');
      }

      setHelpfulCount(result.helpful_count);

      const votedReviews = JSON.parse(localStorage.getItem('votedReviews') || '[]');
      if (!previousState) {
        votedReviews.push(reviewId);
      } else {
        const index = votedReviews.indexOf(reviewId);
        if (index > -1) votedReviews.splice(index, 1);
      }
      localStorage.setItem('votedReviews', JSON.stringify(votedReviews));

      onVoteChange?.(result.helpful_count);
    } catch (err: any) {
      console.error('HelpfulButton error:', err);
      setHasVoted(previousState);
      setHelpfulCount(previousCount);
    } finally {
      setLoading(false);
    }
  }, [reviewId, hasVoted, helpfulCount, loading, onVoteChange]);

  if (!hasMounted) {
    return (
      <button
        disabled
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md bg-gray-100 text-gray-400 cursor-wait"
      >
        <ThumbsUp size={14}/>
        <span>{initialCount}</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleVote}
      disabled={loading}
      className={`
        flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md font-medium transition-all
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          hasVoted
            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/30'
            : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-gray-300'
        }
      `}
      aria-label={hasVoted ? 'Batalkan vote membantu' : 'Vote membantu'}
    >
      <ThumbsUp 
        size={14} 
        className={hasVoted ? 'fill-indigo-400' : ''} 
      />
      <span>{helpfulCount}</span>
      <span className="hidden sm:inline">Membantu</span>
    </button>
  );
}