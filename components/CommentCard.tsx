'use client';

import { useState } from 'react';
import { Heart, MessageSquare, Trash } from 'lucide-react';
import type { Comment } from '@/types/comment';
import ReplyForm from './ReplyForm';
import { AdminBadge } from './admin-badge';
import { createClient } from '@/lib/supabase/client'; // pastikan file ini ada

interface CommentCardProps {
  comment: Comment;
  articleId: string;
  comments: Comment[];
  onCommentAdded: () => void;
}

export default function CommentCard({
  comment,
  articleId,
  comments,
  onCommentAdded,
}: CommentCardProps) {
  const [isReplying, setIsReplying] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const supabase = createClient();

  // Cek apakah user saat ini adalah admin (sekali saat mount)
  if (isAdmin === null) {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        setIsAdmin(profile?.role === 'admin');
      } else {
        setIsAdmin(false);
      }
    })();
  }

  const handleLike = async () => {
    let ipHash = 'anonymous-ip-hash';
    try {
      // Di production, ganti dengan IP asli via middleware
      const encoder = new TextEncoder();
      const data = encoder.encode('127.0.0.1');
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      ipHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      console.warn('IP hashing fallback');
    }

    const res = await fetch('/api/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'like_comment',
        payload: {
          comment_id: comment.id,
          ip_hash: ipHash,
        },
      }),
    });

    if (res.ok) {
      onCommentAdded();
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    const res = await fetch('/api/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'admin_delete_comment',
        payload: { id: comment.id },
      }),
    });

    if (res.ok) {
      onCommentAdded();
    } else {
      alert('Failed to delete comment. Are you logged in as admin?');
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: '2-digit',
    }).replace(/(\d{2})$/, "'$1");
  };

  return (
    <div className={`comment-item ${isReplying ? 'border-l-4 border-primary' : ''}`}>
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium text-gray-700 dark:text-gray-200 flex-shrink-0">
          {comment.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="comment-author">{comment.name}</span>
            {comment.is_admin && <AdminBadge />}
          </div>
          <div className="comment-meta">
            <time>{formatDate(comment.created_at)}</time>
            {comment.rating != null && (
              <div className="comment-rating ml-2">
                {'★'.repeat(5).split('').map((_, i) => (
                  <span key={i} className={i < comment.rating! ? 'text-yellow-500' : 'text-gray-300'}>
                    ★
                  </span>
                ))}
                <span className="ml-1">{comment.rating}/5</span>
              </div>
            )}
          </div>
          <p className="comment-content whitespace-pre-wrap">{comment.comment}</p>

          {comment.media_url && (
            <img
              src={comment.media_url}
              alt="Attached"
              className="mt-2 max-h-48 rounded border object-contain"
            />
          )}

          <div className="flex items-center gap-4 mt-3 text-sm">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 ${comment.liked_by_user ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
              aria-label={comment.liked_by_user ? 'Unlike' : 'Like'}
            >
              <Heart size={16} fill={comment.liked_by_user ? 'currentColor' : 'none'} />
              {comment.likes > 0 && <span>{comment.likes}</span>}
            </button>

            <button
              onClick={() => setIsReplying(!isReplying)}
              className="flex items-center gap-1 text-gray-500 hover:text-blue-600"
            >
              <MessageSquare size={16} /> Reply
            </button>

            {isAdmin && (
              <button
                onClick={handleDelete}
                className="flex items-center gap-1 text-red-500 hover:text-red-700"
              >
                <Trash size={16} /> Delete
              </button>
            )}
          </div>

          {isReplying && (
            <ReplyForm
              articleId={articleId}
              parentId={comment.id}
              parentName={comment.name}
              onSubmitted={() => {
                setIsReplying(false);
                onCommentAdded();
              }}
            />
          )}

          {comments
            .filter((c) => c.parent_id === comment.id)
            .map((reply) => (
              <div key={reply.id} className="mt-4 pl-4 border-l-2 border-border/30">
                <CommentCard
                  comment={reply}
                  articleId={articleId}
                  comments={comments}
                  onCommentAdded={onCommentAdded}
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}