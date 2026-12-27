'use client';

import { memo, useState, useEffect, useRef } from 'react';
import { Heart, MessageSquare, Trash2, MoreHorizontal, Pin, Highlighter, Flag, Shield, AlertTriangle } from 'lucide-react';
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
  currentUserId?: string | null;
  adminName?: string;
  depth?: number;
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
  currentUserId = null,
  adminName = 'Admin',
  depth = 0,
}: CommentCardProps) {
  const [isReplying, setIsReplying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [showHiddenContent, setShowHiddenContent] = useState(false);
  
  const [localLiked, setLocalLiked] = useState(comment.has_liked ?? false);
  const [localLikeCount, setLocalLikeCount] = useState(comment.likes_count ?? 0);
  const lastClickTimeRef = useRef<number>(0);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocalLiked(comment.has_liked ?? false);
    setLocalLikeCount(comment.likes_count ?? 0);
  }, [comment.has_liked, comment.likes_count, comment.id]);

  const isPinned = comment.is_pinned;
  const isHighlighted = comment.is_highlighted;
  const isCommentAdmin = comment.is_admin || false;
  const isToxic = comment.status === 'hidden' || comment.toxicity_level > 0;
  const isDeleted = comment.is_deleted || comment.status === 'deleted';
  
  const repliesCount = comment.replies?.length || 0;
  const hasMultipleReplies = repliesCount > 1;

  const handleLikeClick = () => {
    const now = Date.now();
    const timeDiff = now - lastClickTimeRef.current;
    lastClickTimeRef.current = now;

    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
    }

    if (timeDiff < 300) {
      if (localLiked) {
        setLocalLiked(false);
        setLocalLikeCount((prev) => Math.max(0, prev - 1));
      } else {
        setLocalLiked(true);
        setLocalLikeCount((prev) => prev + 1);
      }
      onLike();
    } else {
      clickTimeoutRef.current = setTimeout(() => {
        if (!localLiked) {
          setLocalLiked(true);
          setLocalLikeCount((prev) => prev + 1);
        }
        onLike();
        clickTimeoutRef.current = null;
      }, 310);
    }
  };

  const handleReply = async (parentId: string, content: string) => {
    const success = await onReply(parentId, content);
    if (success) {
      setIsReplying(false);
    }
    return success;
  };

  if (isDeleted) {
    return (
      <div className={`flex gap-3 py-3 ${depth > 0 ? 'ml-6' : ''}`}>
        <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
          <AlertTriangle size={14} className="text-gray-400" />
        </div>
        <div className="flex-1 pt-1">
          <p className="text-sm text-gray-400 italic">Komentar ini telah dihapus oleh sistem atau admin.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${depth > 0 ? 'ml-6 border-l-2 pl-4 border-gray-200 dark:border-gray-700' : ''}`}>
      <article
        className={`
          relative p-3 sm:p-4 rounded-lg border transition-all duration-200 mb-3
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
          <div className="absolute -top-2 left-4 px-2 py-0.5 bg-yellow-500 text-white text-[10px] rounded-full flex items-center gap-1 z-10 font-medium">
            <Pin size={10} />
            <span>Dipin</span>
          </div>
        )}

        <div className="flex gap-3">
          <div 
            className={`
              w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5
              ${isCommentAdmin
                ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white ring-2 ring-green-400/50'
                : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
              }
            `}
          >
            {comment.user_avatar ? (
              <img src={comment.user_avatar} alt="" className="w-full h-full rounded-full object-cover" />
            ) : isCommentAdmin ? (
              <Shield size={16} />
            ) : (
              comment.user_name?.charAt(0).toUpperCase() || '?'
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
                <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] rounded-full font-medium flex items-center gap-1">
                  <Shield size={10} />
                  Admin
                </span>
              )}
              
              {isHighlighted && (
                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-[10px] rounded-full font-medium">
                  Highlighted
                </span>
              )}
              
              <time className="text-xs text-gray-500 dark:text-gray-400">
                {formatDate(comment.created_at)}
                {comment.is_edited && <span className="italic ml-1">(diedit)</span>}
              </time>
            </div>

            {isToxic && !showHiddenContent ? (
              <button 
                onClick={() => setShowHiddenContent(true)}
                className="mt-1 text-sm text-muted-foreground bg-yellow-500/10 border border-yellow-500/20 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-yellow-500/20 transition-colors w-full text-left group"
              >
                <AlertTriangle className="w-4 h-4 text-yellow-600 shrink-0" />
                <span>Komentar ini disembunyikan karena terdeteksi mengandung kata tidak pantas.</span>
                <span className="text-primary text-xs underline ml-auto opacity-0 group-hover:opacity-100 transition-opacity">Lihat</span>
              </button>
            ) : (
              <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words mb-3">
                 {comment.content || comment.comment || '[Kosong]'}
              </div>
            )}

            {!isToxic && (
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={handleLikeClick}
                  disabled={actionState?.like?.isLoading}
                  className={`
                    flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-red-500/50 select-none
                    ${localLiked
                      ? 'text-red-500 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                      : 'text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 border border-transparent'
                    }
                    disabled:opacity-50 disabled:cursor-not-allowed active:scale-90
                  `}
                >
                  {actionState?.like?.isLoading ? (
                    <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Heart size={14} className={`transition-all duration-200 ${localLiked ? 'fill-red-500 scale-110' : ''}`} />
                  )}
                  <span className="font-semibold tabular-nums">{localLikeCount}</span>
                </button>

                <button
                  onClick={() => setIsReplying(!isReplying)}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/10"
                >
                  <MessageSquare size={14} />
                  <span>Balas</span>
                </button>

                <div className="relative ml-auto">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <MoreHorizontal size={14} />
                  </button>

                  {menuOpen && (
                    <>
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
                          <button onClick={() => { if (confirm('Hapus komentar?')) { onDelete(); setMenuOpen(false); } }} className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <Trash2 size={12} /> Hapus
                          </button>
                        )}
                        {!isAdmin && !isOwner && (
                          <button onClick={() => { onReport(); setMenuOpen(false); }} className="w-full text-left px-4 py-2 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2">
                            <Flag size={12} /> Laporkan
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {isReplying && !isToxic && (
              <div className="mt-4">
                <ReplyForm
                  parentId={comment.id}
                  parentName={comment.user_name || 'User'}
                  onSubmit={handleReply}
                  onCancel={() => setIsReplying(false)}
                  isLoading={actionState?.reply?.isLoading || false}
                  isAdmin={isAdmin}
                  adminName={adminName}
                />
              </div>
            )}
          </div>
        </div>
      </article>

      {repliesCount > 0 && (
        <div className="mt-1">
          {!showReplies && hasMultipleReplies && (
            <button
              onClick={() => setShowReplies(true)}
              className="flex items-center gap-1 text-xs text-primary font-medium mb-2 ml-11 hover:underline"
            >
              Lihat {repliesCount - 1} balasan lainnya
            </button>
          )}

          {(showReplies || !hasMultipleReplies) && (
            <div className="space-y-3">
              {comment.replies?.map((reply) => (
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
                  isOwner={currentUserId === reply.user_id}
                  currentUserId={currentUserId}
                  adminName={adminName}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
});