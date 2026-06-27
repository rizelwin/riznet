'use client';

import { memo } from 'react';
import type { Comment, CommentActionsState } from './types';
import { CommentCard } from './CommentCard';

interface CommentListProps {
  comments: Comment[];
  actionsState: CommentActionsState;
  onLike: (commentId: string) => Promise<void>;
  onDelete: (commentId: string, hardDelete?: boolean) => Promise<void>;
  onPin: (commentId: string, pinned: boolean) => Promise<void>;
  onHighlight: (commentId: string, highlighted: boolean) => Promise<void>;
  onReport: (commentId: string) => Promise<void>;
  onReply: (parentId: string, content: string) => Promise<boolean>;
  isAdmin: boolean;
  currentUserId: string | null;
  adminName?: string;
}

export const CommentList = memo(function CommentList({
  comments,
  actionsState,
  onLike,
  onDelete,
  onPin,
  onHighlight,
  onReport,
  onReply,
  isAdmin,
  currentUserId,
  adminName = 'Admin',
}: CommentListProps) {
  return (
    <div className="space-y-4" role="list" aria-label="Daftar komentar">
      {comments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          actionState={actionsState[comment.id]}
          onLike={() => onLike(comment.id)}
          onDelete={() => onDelete(comment.id, isAdmin)}
          onPin={() => onPin(comment.id, !comment.is_pinned)}
          onHighlight={() => onHighlight(comment.id, !comment.is_highlighted)}
          onReport={() => onReport(comment.id)}
          onReply={onReply}
          isAdmin={isAdmin}
          isOwner={currentUserId === comment.user_id}
          adminName={adminName}
        />
      ))}
    </div>
  );
});