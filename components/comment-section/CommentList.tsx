'use client';

import { CommentCard } from './CommentCard';
import type { Comment, CommentActionsState } from './types';

interface CommentListProps {
  comments: Comment[];
  actionsState: CommentActionsState;
  onLike: (commentId: string) => void;
  onDelete: (commentId: string, hardDelete?: boolean) => void;
  onPin: (commentId: string, pinned: boolean) => void;
  onHighlight: (commentId: string, highlighted: boolean) => void;
  onReport: (commentId: string) => void;
  onReply: (parentId: string, content: string) => Promise<boolean>;
  isAdmin: boolean;
  currentUserId: string | null;
  adminName: string;
}

export function CommentList({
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
  adminName,
}: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Belum ada komentar</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
          Jadilah yang pertama memberikan tanggapan pada artikel ini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" role="list">
      {comments.map((comment) => {
        const isOwner = currentUserId === comment.user_id;
        
        return (
          <CommentCard
            key={comment.id}
            comment={comment}
            actionState={actionsState[comment.id]}
            onLike={() => onLike(comment.id)}
            onDelete={() => onDelete(comment.id)}
            onPin={() => onPin(comment.id, !comment.is_pinned)}
            onHighlight={() => onHighlight(comment.id, !comment.is_highlighted)}
            onReport={() => onReport(comment.id)}
            onReply={onReply}
            isAdmin={isAdmin}
            isOwner={isOwner}
            currentUserId={currentUserId}
            adminName={adminName}
            depth={0}
          />
        );
      })}
    </div>
  );
}