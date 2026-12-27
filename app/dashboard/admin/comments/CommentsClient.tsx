"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import {
  MessageSquare, Search, CheckCircle2, Trash2,
  Clock, AlertTriangle, Pin, Highlighter, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Comment {
  id: string;
  user_name: string;
  content: string;
  page_path: string;
  is_approved: boolean;
  is_spam: boolean;
  is_pinned: boolean;
  is_highlighted: boolean;
  is_deleted: boolean;
  created_at: string;
}

type FilterType = "all" | "approved" | "pending" | "spam" | "pinned";

export function CommentsClient() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  
  const realtimeChannelRef = useRef<any>(null);

  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      const result = await adminApi.getComments({
        filter: filter !== "all" ? filter : undefined,
      });

      if (result.success) {
        setComments(result.data || []);
      }
    } catch (error: any) {
      console.error("Error fetching comments:", error);
      toast.error("Gagal memuat komentar", { description: error.message });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchComments();

    const supabase = createClient();
    
    if (realtimeChannelRef.current) {
      supabase.removeChannel(realtimeChannelRef.current);
    }

    const channel = supabase
      .channel('admin-comments-realtime')
      .on(
        'postgres_changes',
        { 
          event: '*',
          schema: 'public', 
          table: 'article_comments' 
        },
        (payload) => {
          console.log('Realtime update received:', payload);
          
          if (payload.eventType === 'INSERT') {
            const newComment = payload.new as Comment;
            
            const shouldAdd = 
              filter === 'all' ||
              (filter === 'approved' && newComment.is_approved) ||
              (filter === 'pending' && !newComment.is_approved) ||
              (filter === 'spam' && newComment.is_spam) ||
              (filter === 'pinned' && newComment.is_pinned);

            if (shouldAdd) {
              setComments(prev => [newComment, ...prev]);
              toast.info("Komentar baru diterima!");
            }
          } 
          else if (payload.eventType === 'UPDATE') {
            const updatedComment = payload.new as Comment;
            setComments(prev => 
              prev.map(c => c.id === updatedComment.id ? updatedComment : c)
            );
          } 
          else if (payload.eventType === 'DELETE') {
            const deletedId = payload.old.id;
            setComments(prev => prev.filter(c => c.id !== deletedId));
          }
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          console.log('✅ Admin Comments Realtime Connected');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('❌ Realtime Channel Error');
        }
      });

    realtimeChannelRef.current = channel;

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchComments, filter]);

  const handleAction = useCallback(async (
    commentId: string,
    action: string,
    value?: boolean,
    successMessage?: string
  ) => {
    try {
      setActionLoading(commentId);
      const result = await adminApi.moderateComment(commentId, action, value);
      
      if (result.success) {
        toast.success(successMessage || `Komentar ${action}`);
      }
    } catch (error: any) {
      console.error(`Error ${action} comment:`, error);
      toast.error(`Gagal ${action} komentar`, { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, []);

  const filteredComments = comments.filter(c => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return c.user_name?.toLowerCase().includes(q) || c.content?.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
              <MessageSquare className="text-white" size={24} fill="currentColor" />
            </div>
            Comments
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Moderate user comments (Realtime Active)
          </p>
        </div>
        <button
          onClick={fetchComments}
          disabled={loading}
          className="p-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 hover:border-blue-400/50 transition-all disabled:opacity-50"
          title="Refresh Manual"
        >
          <RefreshCw size={18} className={cn("text-slate-600 dark:text-slate-300", loading && "animate-spin")} />
        </button>
      </div>

      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search comments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["all", "pending", "approved", "spam", "pinned"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize",
                  filter === f
                    ? "bg-blue-500 text-white shadow-lg"
                    : "bg-white/50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-white/70"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading comments...</p>
          </div>
        ) : filteredComments.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No comments found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredComments.map((comment) => (
              <div
                key={comment.id}
                className={cn(
                  "p-5 rounded-2xl border transition-all",
                  comment.is_spam
                    ? "bg-red-50/50 dark:bg-red-500/5 border-red-200 dark:border-red-500/20"
                    : comment.is_pinned
                    ? "bg-yellow-50/50 dark:bg-yellow-500/5 border-yellow-200 dark:border-yellow-500/20"
                    : "bg-white/50 dark:bg-white/5 border-slate-200/50 dark:border-white/10"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {comment.user_name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{comment.user_name}</p>
                      <p className="text-xs text-slate-500">{comment.page_path}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold capitalize",
                    comment.is_spam ? "bg-red-500/10 text-red-600" :
                    comment.is_approved ? "bg-green-500/10 text-green-600" :
                    "bg-amber-500/10 text-amber-600"
                  )}>
                    {comment.is_spam ? (
                      <><AlertTriangle size={12} /> Spam</>
                    ) : comment.is_approved ? (
                      <><CheckCircle2 size={12} /> Approved</>
                    ) : (
                      <><Clock size={12} /> Pending</>
                    )}
                  </span>
                </div>

                <p className={cn(
                  "text-sm leading-relaxed mb-3",
                  comment.is_spam ? "text-red-600 dark:text-red-400 line-through" : "text-slate-700 dark:text-slate-300"
                )}>
                  {comment.content}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    {new Date(comment.created_at).toLocaleString()}
                  </p>
                  <div className="flex gap-2">
                    {!comment.is_approved && (
                      <button
                        onClick={() => handleAction(comment.id, "approve", undefined, "Komentar disetujui")}
                        disabled={actionLoading === comment.id}
                        className="p-2 rounded-lg hover:bg-green-500/10 transition-colors disabled:opacity-50"
                        title="Approve"
                      >
                        <CheckCircle2 size={16} className="text-green-500" />
                      </button>
                    )}
                    <button
                      onClick={() => handleAction(comment.id, "pin", !comment.is_pinned, comment.is_pinned ? "Pin dilepas" : "Komentar dipin")}
                      disabled={actionLoading === comment.id}
                      className="p-2 rounded-lg hover:bg-yellow-500/10 transition-colors disabled:opacity-50"
                      title={comment.is_pinned ? "Unpin" : "Pin"}
                    >
                      <Pin size={16} className={comment.is_pinned ? "text-yellow-500" : "text-slate-400"} />
                    </button>
                    <button
                      onClick={() => handleAction(comment.id, "highlight", !comment.is_highlighted, comment.is_highlighted ? "Highlight dilepas" : "Komentar di-highlight")}
                      disabled={actionLoading === comment.id}
                      className="p-2 rounded-lg hover:bg-purple-500/10 transition-colors disabled:opacity-50"
                      title="Highlight"
                    >
                      <Highlighter size={16} className={comment.is_highlighted ? "text-purple-500" : "text-slate-400"} />
                    </button>
                    <button
                      onClick={() => handleAction(comment.id, "spam", !comment.is_spam, comment.is_spam ? "Spam dihapus" : "Ditandai spam")}
                      disabled={actionLoading === comment.id}
                      className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                      title="Mark as Spam"
                    >
                      <AlertTriangle size={16} className={comment.is_spam ? "text-red-500" : "text-slate-400"} />
                    </button>
                    <button
                      onClick={() => handleAction(comment.id, "delete", undefined, "Komentar dihapus")}
                      disabled={actionLoading === comment.id}
                      className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}