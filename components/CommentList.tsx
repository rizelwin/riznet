'use client';

import type { Comment } from '@/types/comment';
import CommentCard from './CommentCard';

interface CommentListProps {
  comments: Comment[];
  onCommentAdded?: () => void;
}

export default function CommentList({ comments, onCommentAdded }: CommentListProps) {
  if (!comments.length) {
    return <p className="text-sm text-gray-500">No comments yet.</p>;
  }

  const rootComments = comments.filter((comment) => !comment.parent_id);

  return (
    <div className="space-y-6">
      {rootComments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          articleId={comment.page_path || 'global'}
          comments={comments}
          onCommentAdded={onCommentAdded || (() => {})}
        />
      ))}
    </div>
  );
}