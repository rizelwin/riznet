'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { commentActions } from '@/lib/api/comments';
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

function buildNestedComments(flatComments: Comment[]): Comment[] {
  const commentMap = new Map<string, Comment>();
  const rootComments: Comment[] = [];

  flatComments.forEach((comment) => {
    commentMap.set(comment.id, { 
      ...comment, 
      replies: comment.replies || [] 
    });
  });

  flatComments.forEach((comment) => {
    const current = commentMap.get(comment.id);
    if (!current) return;

    if (comment.parent_id && commentMap.has(comment.parent_id)) {
      const parent = commentMap.get(comment.parent_id);
      
      if (parent) {
        if (!parent.replies) {
          parent.replies = [];
        }
        parent.replies.push(current);
      }
    } else {
      rootComments.push(current);
    }
  });

  return rootComments;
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
  const realtimeChannelRef = useRef<any>(null);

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
          throw new Error(result.error || 'Invalid response from server');
        }

        const rawComments = result.data || [];
        const nestedComments = buildNestedComments(rawComments);

        if (append) {
          setComments((prev) => [...prev, ...nestedComments]);
        } else {
          setComments(nestedComments);
        }

        setHasMore(result.hasMore || false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }

        const errorMessage = err instanceof Error ? err.message : 'Gagal memuat komentar';
        setError(errorMessage);
        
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

    const supabase = createClient();
    const channel = supabase
      .channel(`comments-${slug}`)
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'article_comments', 
          filter: `page_path=eq.${pagePath}` 
        },
        () => {
          fetchComments(sort, 0, false);
        }
      )
      .subscribe();

    realtimeChannelRef.current = channel;

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (realtimeChannelRef.current) {
        supabase.removeChannel(realtimeChannelRef.current);
      }
    };
  }, [pagePath, sort, fetchComments, slug]);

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