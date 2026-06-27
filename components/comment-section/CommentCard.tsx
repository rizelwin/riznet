'use client';

import { memo, useState } from 'react';
import { Heart, MessageSquare, Trash2, MoreHorizontal, Pin, Highlighter, Flag, Shield } from 'lucide-react';
import type { Comment, ActionState } from './types';
import { formatDate } from './utils';
import { ReplyForm } from './ReplyForm';

interface CommentCardProps {
  comment: Comment;
  actionState?: {
    like?: ActionState;
    delete?: ActionState;
    pin?: ActionState;
    highlight?: ActionState;
    report?: ActionState;
    reply?: ActionState;
  };
  onLike: () => void;
  onDelete: () => void;
  onPin: () => void;
  onHighlight: () => void;
  onReport: () => void;
  onReply: (parentId: string, content: string) => Promise<boolean>;
  isAdmin: boolean;
  isOwner: boolean;
  adminName?: string;
}

export const CommentCard = memo(function CommentCard({
  comment,
  actionState,
  onLike,
  onDelete,
  onPin,
  onHighlight,
  onReport,
  onReply,
  isAdmin,
  isOwner,
  adminName = 'Admin',
}: CommentCardProps) {
  const [isReplying, setIsReplying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isPinned = comment.is_pinned;
  const isHighlighted = comment.is_highlighted;
  const hasLiked = comment.has_liked;
  const likeCount = comment.likes_count;
  const isCommentAdmin = comment.is_admin || false;

  const handleReply = async (parentId: string, content: string) => {
    const success = await onReply(parentId, content);
    if (success) {
      setIsReplying(false);
    }
    return success;
  };

  return (
    <article
      className={`
        relative p-4 rounded-lg border transition-all duration-200
        ${isPinned 
          ? 'border-yellow-300 dark:border-yellow-700 bg-yellow-50/50 dark:bg-yellow-900/10' 
          : isHighlighted
            ? 'border-blue-300 dark:border-blue-700 bg-blue-50/50 dark:bg-blue-900/10'
            : isCommentAdmin
              ? 'border-green-300 dark:border-green-700 bg-green-50/30 dark:bg-green-900/10'
              : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
        }
        hover:shadow-md
      `}
      role="listitem"
    >
      {isPinned && (
        <div className="absolute -top-2 left-4 px-2 py-0.5 bg-yellow-500 text-white text-xs rounded-full flex items-center gap-1">
          <Pin size={10} />
          <span>Dipin</span>
        </div>
      )}

      <div className="flex gap-3">
        <div 
          className={`
            w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
            ${isCommentAdmin
              ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white ring-2 ring-green-400/50'
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
            }
          `}
          aria-hidden="true"
        >
          {comment.user_avatar ? (
            <img src={comment.user_avatar} alt="" className="w-full h-full rounded-full object-cover" />
          ) : isCommentAdmin ? (
            <Shield size={16} />
          ) : (
            comment.user_name.charAt(0).toUpperCase()
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`font-semibold text-sm ${
              isCommentAdmin 
                ? 'text-green-700 dark:text-green-400' 
                : 'text-gray-900 dark:text-white'
            }`}>
              {comment.user_name || 'Anonim'}
            </span>
            
            {isCommentAdmin && (
              <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full font-medium flex items-center gap-1">
                <Shield size={10} />
                Admin
              </span>
            )}
            
            {isHighlighted && (
              <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full font-medium">
                Highlighted
              </span>
            )}
            
            <time 
              className="text-xs text-gray-500 dark:text-gray-400"
              dateTime={comment.created_at}
            >
              {formatDate(comment.created_at)}
              {comment.is_edited && <span className="italic ml-1">(diedit)</span>}
            </time>
          </div>

          <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words mb-3">
            {comment.is_deleted ? (
              <em className="text-gray-400">[Komentar telah dihapus]</em>
            ) : (
              comment.content
            )}
          </div>

          {!comment.is_deleted && (
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={onLike}
                disabled={actionState?.like?.isLoading}
                className={`
                  flex items-center gap-1 text-xs px-3 py-1 rounded-full transition-all
                  focus:outline-none focus:ring-2 focus:ring-red-500
                  ${hasLiked
                    ? 'text-red-500'
                    : 'text-gray-500 hover:text-red-500'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
                aria-label={hasLiked ? 'Batal suka' : 'Suka komentar'}
                aria-pressed={hasLiked}
              >
                {actionState?.like?.isLoading ? (
                  <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Heart size={14} className={hasLiked ? 'fill-red-500' : ''} />
                )}
                <span>{likeCount}</span>
              </button>

              <button
                onClick={() => setIsReplying(!isReplying)}
                className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors"
              >
                <MessageSquare size={14} />
                <span>Balas</span>
              </button>

              <div className="relative ml-auto">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  aria-label="Menu komentar"
                >
                  <MoreHorizontal size={14} />
                </button>

                {menuOpen && (
                  <>
                    {/* Backdrop to close menu */}
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setMenuOpen(false)}
                    />
                    
                    <div className="absolute right-0 top-8 z-20 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-1">
                      {isAdmin && (
                        <>
                          <button
                            onClick={() => {
                              onPin();
                              setMenuOpen(false);
                            }}
                            disabled={actionState?.pin?.isLoading}
                            className="w-full text-left px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 disabled:opacity-50"
                          >
                            <Pin size={12} />
                            {isPinned ? 'Lepas Pin' : 'Sematkan'}
                          </button>
                          <button
                            onClick={() => {
                              onHighlight();
                              setMenuOpen(false);
                            }}
                            disabled={actionState?.highlight?.isLoading}
                            className="w-full text-left px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 disabled:opacity-50"
                          >
                            <Highlighter size={12} />
                            {isHighlighted ? 'Lepas Highlight' : 'Highlight'}
                          </button>
                          <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
                          <button
                            onClick={() => {
                              if (confirm('Hapus komentar ini secara permanen?')) {
                                onDelete();
                                setMenuOpen(false);
                              }
                            }}
                            disabled={actionState?.delete?.isLoading}
                            className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 disabled:opacity-50"
                          >
                            {actionState?.delete?.isLoading ? (
                              <div className="w-3 h-3 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Trash2 size={12} />
                            )}
                            Hapus Permanen
                          </button>
                        </>
                      )}
                      {isOwner && !isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm('Hapus komentar ini?')) {
                              onDelete();
                              setMenuOpen(false);
                            }
                          }}
                          disabled={actionState?.delete?.isLoading}
                          className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 disabled:opacity-50"
                        >
                          {actionState?.delete?.isLoading ? (
                            <div className="w-3 h-3 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Trash2 size={12} />
                          )}
                          Hapus
                        </button>
                      )}
                      {!isAdmin && !isOwner && (
                        <button
                          onClick={() => {
                            onReport();
                            setMenuOpen(false);
                          }}
                          disabled={actionState?.report?.isLoading}
                          className="w-full text-left px-3 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 disabled:opacity-50"
                        >
                          <Flag size={12} />
                          Laporkan
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {isReplying && !comment.is_deleted && (
            <ReplyForm
              parentId={comment.id}
              parentName={comment.user_name || 'User'}
              onSubmit={handleReply}
              onCancel={() => setIsReplying(false)}
              isLoading={actionState?.reply?.isLoading || false}
              isAdmin={isAdmin}
              adminName={adminName}
            />
          )}

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 pl-4 space-y-3 border-l-2 border-gray-200 dark:border-gray-700">
              {comment.replies.map((reply) => (
                <CommentCard
                  key={reply.id}
                  comment={reply}
                  actionState={actionState}
                  onLike={onLike}
                  onDelete={onDelete}
                  onPin={onPin}
                  onHighlight={onHighlight}
                  onReport={onReport}
                  onReply={onReply}
                  isAdmin={isAdmin}
                  isOwner={isOwner}
                  adminName={adminName}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
});