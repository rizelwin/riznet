'use client';

import { useMemo } from 'react';
import { useComments } from './hooks/useComments';
import { useCommentActions } from './hooks/useCommentActions';
import { useToast } from './hooks/useToast';
import { CommentForm } from './CommentForm';
import { SortButtons } from './SortButtons';
import { CommentList } from './CommentList';
import { ToastContainer } from './Toast';
import SubscribeSection from '@/components/SubscribeSection';
import { useUserInfo } from '@/hooks/useUserInfo';
import type { Comment } from './types';

interface CommentSectionProps {
  slug: string;
  initialComments?: Comment[];
  isAdmin?: boolean;
  currentUserId?: string | null;
}

export default function CommentSection({ 
  slug, 
  initialComments = [],
  isAdmin: propIsAdmin = false,
  currentUserId: propCurrentUserId = null,
}: CommentSectionProps) {
  const pagePath = `/${slug}`;
  
  const { user, isAdmin: hookIsAdmin, isLoading: isLoadingUser } = useUserInfo();
  const { toasts, addToast, removeToast } = useToast();
  
  const isAdmin = propIsAdmin || hookIsAdmin;
  const currentUserId = propCurrentUserId || user?.id || null;
  
  const adminName = user?.user_metadata?.full_name || 
                    user?.email?.split('@')[0] || 
                    'Admin';
  
  const {
    comments,
    sort,
    isLoading: isLoadingComments,
    error: commentsError,
    hasMore,
    setSort,
    refresh,
    loadMore,
  } = useComments({
    slug,
    initialComments,
  });

  const {
    actionsState,
    isSubmitting,
    submitComment,
    likeComment,
    deleteComment,
    pinComment,
    highlightComment,
    reportComment,
    replyToComment,
  } = useCommentActions({
    pagePath,
    onRefresh: refresh,
    onToast: addToast,
    isAdmin,
  });

  const commentCount = useMemo(() => comments.length, [comments]);

  if (isLoadingUser) {
    return (
      <section className="mt-10" aria-label="Memuat komentar">
        <div className="flex items-center justify-center py-10">
          <div 
            className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"
            role="status"
            aria-label="Memuat"
          />
          <span className="ml-3 text-sm text-gray-500">Memuat...</span>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-10" aria-label="Bagian komentar">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="mt-6 flex justify-between items-center flex-wrap gap-3">
        <h3 className="text-lg font-medium">
          Komentar ({commentCount})
        </h3>
        <SubscribeSection />
      </div>

      <SortButtons currentSort={sort} onSortChange={setSort} />

      {commentsError && (
        <div 
          className="mb-4 p-3 rounded-lg text-sm bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
          role="alert"
        >
          {commentsError}
          <button
            onClick={refresh}
            className="ml-2 underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
          >
            Coba lagi
          </button>
        </div>
      )}

      <CommentForm
        onSubmit={submitComment}
        isSubmitting={isSubmitting}
        user={user ? {
          id: user.id,
          name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
          email: user.email || '',
          avatar: user.user_metadata?.avatar_url || null,
        } : null}
        isAdmin={isAdmin}
        adminName={adminName}
      />

      {isLoadingComments && comments.length === 0 ? (
        <div className="flex items-center justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
          <span className="ml-3 text-sm text-gray-500">Memuat komentar...</span>
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          <p className="text-sm">Belum ada komentar.</p>
          <p className="text-xs mt-1">Jadilah yang pertama berkomentar!</p>
        </div>
      ) : (
        <>
          <CommentList
            comments={comments}
            actionsState={actionsState}
            onLike={likeComment}
            onDelete={deleteComment}
            onPin={pinComment}
            onHighlight={highlightComment}
            onReport={reportComment}
            onReply={replyToComment}
            isAdmin={isAdmin}
            currentUserId={currentUserId}
            adminName={adminName}
          />

          {hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={loadMore}
                disabled={isLoadingComments}
                className="
                  px-6 py-2 rounded-lg text-sm font-medium
                  bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300
                  hover:bg-gray-200 dark:hover:bg-gray-600
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
              >
                {isLoadingComments ? 'Memuat...' : 'Muat Lebih Banyak'}
              </button>
            </div>
          )}
        </>
      )}

      {!user && (
        <footer className="mt-8 text-xs text-gray-500 dark:text-gray-400 text-center border-t border-gray-200 dark:border-gray-700 pt-4">
          Beberapa komentar mungkin hanya terlihat untuk pengunjung yang login.{' '}
          <a 
            href="/login" 
            className="text-blue-600 hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          >
            Masuk
          </a>
        </footer>
      )}
    </section>
  );
}