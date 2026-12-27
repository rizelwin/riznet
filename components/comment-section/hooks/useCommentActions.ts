'use client';

import { useState, useCallback } from 'react';
import { commentActions } from '@/lib/api/comments';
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

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
      return error.message;
    }
    return 'Terjadi kesalahan yang tidak terduga';
  };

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
          if (result.moderation?.isToxic) {
            if (result.moderation.status === 'deleted') {
              onToast('Komentar dihapus otomatis karena mengandung kata terlarang', 'warning');
            } else {
              onToast('Komentar disembunyikan karena terdeteksi mengandung kata tidak pantas', 'warning');
            }
          } else {
            onToast('Komentar berhasil dikirim!', 'success');
          }
          onRefresh();
          return true;
        }
        return false;
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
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
        const result = await commentActions.likeComment(commentId);
        
        if (!result.success) {
          throw new Error(result.error || 'Gagal menyukai komentar');
        }
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
      } finally {
        updateActionState(commentId, 'like', { isLoading: false });
      }
    },
    [onToast, updateActionState]
  );

  const deleteComment = useCallback(
    async (commentId: string, hardDelete: boolean = false): Promise<void> => {
      updateActionState(commentId, 'delete', { isLoading: true });
      try {
        const isHardDelete = hardDelete && isAdmin;
        
        const result = await commentActions.deleteComment(commentId, isHardDelete);
        
        if (!result.success) {
          throw new Error(result.error || 'Gagal menghapus komentar');
        }

        onToast(isHardDelete ? 'Komentar dihapus permanen' : 'Komentar dihapus', 'success');
        onRefresh();
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
      } finally {
        updateActionState(commentId, 'delete', { isLoading: false });
      }
    },
    [isAdmin, onRefresh, onToast, updateActionState]
  );

  const pinComment = useCallback(
    async (commentId: string, pinned: boolean): Promise<void> => {
      if (!isAdmin) {
        onToast('Hanya admin yang dapat menyematkan komentar', 'error');
        return;
      }

      updateActionState(commentId, 'pin', { isLoading: true });
      try {
        const result = await commentActions.pinComment(commentId, pinned);
        
        if (!result.success) {
          throw new Error(result.error || 'Gagal mengubah status pin');
        }

        onToast(pinned ? 'Komentar disematkan' : 'Pin dilepas', 'success');
        onRefresh();
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
      } finally {
        updateActionState(commentId, 'pin', { isLoading: false });
      }
    },
    [isAdmin, onRefresh, onToast, updateActionState]
  );

  const highlightComment = useCallback(
    async (commentId: string, highlighted: boolean): Promise<void> => {
      if (!isAdmin) {
        onToast('Hanya admin yang dapat menyorot komentar', 'error');
        return;
      }

      updateActionState(commentId, 'highlight', { isLoading: true });
      try {
        const result = await commentActions.highlightComment(commentId, highlighted);
        
        if (!result.success) {
          throw new Error(result.error || 'Gagal mengubah status highlight');
        }

        onToast(highlighted ? 'Komentar di-highlight' : 'Highlight dilepas', 'success');
        onRefresh();
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
      } finally {
        updateActionState(commentId, 'highlight', { isLoading: false });
      }
    },
    [isAdmin, onRefresh, onToast, updateActionState]
  );

  const reportComment = useCallback(
    async (commentId: string): Promise<void> => {
      const reason = prompt('Alasan melaporkan komentar ini:');
      if (!reason || reason.length < 10) {
        if (reason !== null) onToast('Alasan minimal 10 karakter', 'error');
        return;
      }

      updateActionState(commentId, 'report', { isLoading: true });
      try {
        const result = await commentActions.reportComment(commentId, reason);
        
        if (!result.success) {
          throw new Error(result.error || 'Gagal mengirim laporan');
        }

        onToast('Laporan berhasil dikirim', 'success');
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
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
          if (result.moderation?.isToxic) {
            onToast('Balasan disembunyikan karena mengandung kata tidak pantas', 'warning');
          } else {
            onToast('Balasan terkirim', 'success');
          }
          onRefresh();
          return true;
        }
        return false;
      } catch (error) {
        onToast(getErrorMessage(error), 'error');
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