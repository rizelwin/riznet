'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useUser } from './hooks/useUser';
import { useAuth } from '@/hooks/useAuth';
import { useComments } from './hooks/useComments';
import { useCommentActions } from './hooks/useCommentActions';
import { useToast } from './hooks/useToast';
import { CommentForm } from './CommentForm';
import { CommentList } from './CommentList';
import { SortButtons } from './SortButtons';
import { ToastContainer } from './ToastContainer';
import { Button } from '@/components/ui/button';
import { Loader2, MessageCircle, MessageSquareOff } from 'lucide-react';

interface CommentSectionProps {
  slug: string;
}

export default function CommentSection({ slug }: CommentSectionProps) {
  const { toasts, addToast, removeToast } = useToast();
  
  const { user: userInfo, isLoading: userLoading, adminName } = useUser();
  const { user: authUser, isAdmin: authIsAdmin } = useAuth();

  const isUserAdmin = 
    authIsAdmin === true || 
    authUser?.email?.toLowerCase() === 'rizelwinhaner@gmail.com';

  const currentUserId = authUser?.id || null;
  
  const [isCommentsEnabled, setIsCommentsEnabled] = useState(true);
  const [isLoadingSettings, setIsLoadingSettings] = useState(true);

  useEffect(() => {
    const checkSettings = async () => {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from('site_settings')
          .select('value')
          .eq('key', 'comments_enabled')
          .single();
        
        if (data) {
          setIsCommentsEnabled((data.value as { enabled: boolean }).enabled ?? true);
        }
      } catch (error) {
        console.error('Failed to load comment settings:', error);
      } finally {
        setIsLoadingSettings(false);
      }
    };

    checkSettings();

    const supabase = createClient();
    const channel = supabase
      .channel('comment-settings')
      .on(
        'postgres_changes',
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'site_settings',
          filter: 'key=eq.comments_enabled'
        },
        (payload) => {
          const newValue = (payload.new.value as { enabled: boolean }).enabled ?? true;
          setIsCommentsEnabled(newValue);
          if (!newValue) {
            addToast('Komentar telah dinonaktifkan oleh admin', 'info');
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [addToast]);

  const {
    comments,
    sort,
    isLoading: commentsLoading,
    error: commentsError,
    hasMore,
    setSort,
    refresh,
    loadMore,
  } = useComments({ slug });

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
    pagePath: `/${slug}`,
    onRefresh: refresh,
    onToast: addToast,
    isAdmin: isUserAdmin,
  });

  if (userLoading || isLoadingSettings) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">Memuat...</span>
      </div>
    );
  }

  if (!isCommentsEnabled) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-12">
        <div className="bg-muted/50 border border-dashed border-muted-foreground/25 rounded-xl p-8 text-center">
          <MessageSquareOff className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Komentar Dinonaktifkan
          </h3>
          <p className="text-muted-foreground text-sm">
            Fitur komentar sedang dinonaktifkan oleh administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 mt-12">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="bg-card border rounded-xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="w-5 h-5 text-blue-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Diskusi & Komentar
          </h2>
        </div>
        
        <CommentForm
          onSubmit={submitComment}
          isSubmitting={isSubmitting}
          user={userInfo}
          isAdmin={isUserAdmin}
          adminName={adminName}
        />
      </div>

      <div className="space-y-4">
        <SortButtons currentSort={sort} onSortChange={setSort} />

        {commentsError && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm flex items-center justify-between">
            <span>{commentsError}</span>
            <button 
              onClick={refresh} 
              className="ml-2 underline font-medium hover:text-red-800 dark:hover:text-red-300"
            >
              Coba lagi
            </button>
          </div>
        )}

        <CommentList
          comments={comments}
          actionsState={actionsState}
          onLike={likeComment}
          onDelete={deleteComment}
          onPin={pinComment}
          onHighlight={highlightComment}
          onReport={reportComment}
          onReply={replyToComment}
          isAdmin={isUserAdmin}
          currentUserId={currentUserId}
          adminName={adminName}
        />

        {hasMore && (
          <div className="flex justify-center pt-4">
            <Button
              variant="outline"
              onClick={loadMore}
              disabled={commentsLoading}
              className="w-full sm:w-auto"
            >
              {commentsLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Memuat...
                </>
              ) : (
                'Muat Lebih Banyak'
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}