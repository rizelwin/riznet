'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { commentActions } from '@/lib/api/interactions';
import type { Comment } from '../types';
import { COMMENT_LIMITS } from '../constants';

type SortType = 'newest' | 'oldest' | 'most_liked';

interface UseCommentsProps {
  slug: string;
  initialComments?: Comment[];
}

interface UseCommentsReturn {
  comments: Comment[];
  sort: SortType;
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  setSort: (sort: SortType) => void;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
}

export function useComments({
  slug,
  initialComments = [],
}: UseCommentsProps): UseCommentsReturn {
  const pagePath = `/${slug}`;
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [sort, setSort] = useState<SortType>('newest');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchComments = useCallback(
    async (currentSort: SortType, currentOffset: number, append: boolean = false) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const result = await commentActions.getComments(
          pagePath,
          currentSort,
          append ? COMMENT_LIMITS.LOAD_MORE_LIMIT : COMMENT_LIMITS.INITIAL_LIMIT,
          currentOffset
        );

        if (!result.success) {
          throw new Error('Invalid response from server');
        }

        const newComments = result.data || [];

        if (append) {
          setComments((prev) => [...prev, ...newComments]);
        } else {
          setComments(newComments);
        }

        setHasMore(result.hasMore || false);
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return;
        }

        console.error('[useComments] Error:', err);
        setError(err.message || 'Gagal memuat komentar');
        
        if (!append && initialComments.length > 0) {
          setComments(initialComments);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [pagePath, initialComments]
  );

  useEffect(() => {
    fetchComments(sort, 0, false);

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [pagePath]);

  const handleSetSort = useCallback(
    (newSort: SortType) => {
      if (newSort === sort) return;
      
      setSort(newSort);
      setOffset(0);
      fetchComments(newSort, 0, false);
    },
    [sort, fetchComments]
  );

  const refresh = useCallback(async () => {
    setOffset(0);
    await fetchComments(sort, 0, false);
  }, [sort, fetchComments]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    const newOffset = offset + COMMENT_LIMITS.LOAD_MORE_LIMIT;
    setOffset(newOffset);
    await fetchComments(sort, newOffset, true);
  }, [isLoading, hasMore, offset, sort, fetchComments]);

  return {
    comments,
    sort,
    isLoading,
    error,
    hasMore,
    setSort: handleSetSort,
    refresh,
    loadMore,
  };
}