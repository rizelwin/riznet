'use client';

import { commentActions } from '@/lib/api/interactions';
import { useState, useCallback } from 'react';
import type { CommentActionsState, ActionType, ActionState, ToastType } from '../types';

interface UseCommentActionsProps {
  pagePath: string;
  onRefresh: () => void;
  onToast: (message: string, type?: ToastType) => void;
  isAdmin: boolean;
}

export function useCommentActions({
  pagePath,
  onRefresh,
  onToast,
  isAdmin,
}: UseCommentActionsProps) {
  const [actionsState, setActionsState] = useState<CommentActionsState>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateActionState = useCallback(
    (commentId: string, action: ActionType, state: Partial<ActionState>) => {
      setActionsState((prev) => {
        const currentAction = prev[commentId]?.[action] ?? { isLoading: false };
        return {
          ...prev,
          [commentId]: {
            ...prev[commentId],
            [action]: { ...currentAction, ...state },
          },
        };
      });
    },
    []
  );

  const submitComment = useCallback(
    async (content: string, userName?: string): Promise<boolean> => {
      setIsSubmitting(true);
      try {
        const result = await commentActions.createComment({
          page_path: pagePath,
          content,
          user_name: userName,
        });

        if (result.success) {
          onToast('Komentar berhasil dikirim!', 'success');
          onRefresh();
          return true;
        }
        return false;
      } catch (error: any) {
        onToast(error.message || 'Gagal mengirim komentar', 'error');
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [pagePath, onRefresh, onToast]
  );

  const likeComment = useCallback(
    async (commentId: string): Promise<void> => {
      updateActionState(commentId, 'like', { isLoading: true });
      try {
        await commentActions.likeComment(commentId);
        onRefresh();
      } catch (error: any) {
        onToast(error.message || 'Gagal menyukai komentar', 'error');
      } finally {
        updateActionState(commentId, 'like', { isLoading: false });
      }
    },
    [onRefresh, onToast, updateActionState]
  );

  const deleteComment = useCallback(
    async (commentId: string, hardDelete?: boolean): Promise<void> => {
      updateActionState(commentId, 'delete', { isLoading: true });
      try {
        await commentActions.deleteComment(commentId, hardDelete && isAdmin);
        onToast('Komentar dihapus', 'success');
        onRefresh();
      } catch (error: any) {
        onToast(error.message || 'Gagal menghapus komentar', 'error');
      } finally {
        updateActionState(commentId, 'delete', { isLoading: false });
      }
    },
    [isAdmin, onRefresh, onToast, updateActionState]
  );

  const pinComment = useCallback(
    async (commentId: string, pinned: boolean): Promise<void> => {
      updateActionState(commentId, 'pin', { isLoading: true });
      try {
        await commentActions.pinComment(commentId, pinned);
        onToast(pinned ? 'Komentar disematkan' : 'Pin dilepas', 'success');
        onRefresh();
      } catch (error: any) {
        onToast(error.message || 'Gagal menyematkan komentar', 'error');
      } finally {
        updateActionState(commentId, 'pin', { isLoading: false });
      }
    },
    [onRefresh, onToast, updateActionState]
  );

  const highlightComment = useCallback(
    async (commentId: string, highlighted: boolean): Promise<void> => {
      updateActionState(commentId, 'highlight', { isLoading: true });
      try {
        await commentActions.highlightComment(commentId, highlighted);
        onToast(highlighted ? 'Komentar di-highlight' : 'Highlight dilepas', 'success');
        onRefresh();
      } catch (error: any) {
        onToast(error.message || 'Gagal menyorot komentar', 'error');
      } finally {
        updateActionState(commentId, 'highlight', { isLoading: false });
      }
    },
    [onRefresh, onToast, updateActionState]
  );

  const reportComment = useCallback(
    async (commentId: string): Promise<void> => {
      const reason = prompt('Alasan melaporkan komentar ini:');
      if (!reason || reason.length < 10) {
        onToast('Alasan minimal 10 karakter', 'error');
        return;
      }

      updateActionState(commentId, 'report', { isLoading: true });
      try {
        await commentActions.reportComment(commentId, reason);
        onToast('Laporan berhasil dikirim', 'success');
      } catch (error: any) {
        onToast(error.message || 'Gagal melaporkan komentar', 'error');
      } finally {
        updateActionState(commentId, 'report', { isLoading: false });
      }
    },
    [onToast, updateActionState]
  );

  const replyToComment = useCallback(
    async (parentId: string, content: string): Promise<boolean> => {
      try {
        const result = await commentActions.createComment({
          page_path: pagePath,
          content,
          parent_id: parentId,
        });

        if (result.success) {
          onToast('Balasan terkirim', 'success');
          onRefresh();
          return true;
        }
        return false;
      } catch (error: any) {
        onToast(error.message || 'Gagal mengirim balasan', 'error');
        return false;
      }
    },
    [pagePath, onRefresh, onToast]
  );

  return {
    actionsState,
    isSubmitting,
    submitComment,
    likeComment,
    deleteComment,
    pinComment,
    highlightComment,
    reportComment,
    replyToComment,
  };
}