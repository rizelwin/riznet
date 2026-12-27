"use client";

import { useState } from "react";
import { GlassCard } from "../../_components/cards/GlassCard";
import { MessageCircle, CheckCircle, Clock, AlertCircle, Trash2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { resolveFeedbackAction, deleteFeedbackAction } from "@/app/dashboard/admin/_actions/feedback";

interface FeedbackItem {
  id: string;
  page_path: string;
  page_title: string | null;
  feedback_type: 'helpful' | 'not-helpful';
  comment: string | null;
  status: string | null;
  admin_response: string | null;
  created_at: string;
  screen_resolution: string | null;
}

interface Props {
  initialFeedbacks: FeedbackItem[];
}

export function FeedbackClient({ initialFeedbacks }: Props) {
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const handleResolve = async (id: string) => {
    const response = prompt("Masukkan balasan admin:");
    if (!response) return;

    setActionLoading(id);
    
    const formData = new FormData();
    formData.append('id', id);
    formData.append('response', response);

    const result = await resolveFeedbackAction(formData);
    
    if (result.success) {
      toast.success("Feedback berhasil diselesaikan");
    } else {
      toast.error(result.message || "Gagal menyelesaikan feedback");
    }
    
    setActionLoading(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus feedback ini secara permanen?")) return;

    setActionLoading(id);
    
    const formData = new FormData();
    formData.append('id', id);

    const result = await deleteFeedbackAction(formData);
    
    if (result.success) {
      toast.success("Feedback dihapus");
    } else {
      toast.error(result.message || "Gagal menghapus feedback");
    }
    
    setActionLoading(null);
  };

  const getStatusIcon = (status: string | null) => {
    if (status === "resolved") return <CheckCircle size={16} className="text-green-500" />;
    return <Clock size={16} className="text-amber-500" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50" />
            <MessageCircle className="relative text-blue-500" size={32} />
          </div>
          Manajemen Feedback
        </h1>
      </div>

      <GlassCard>
        {initialFeedbacks.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">Belum ada feedback masuk</p>
          </div>
        ) : (
          <div className="space-y-4">
            {initialFeedbacks.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 transition-all hover:border-blue-500/30"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                        item.feedback_type === 'helpful' 
                          ? "bg-green-500/10 text-green-600 border border-green-500/20" 
                          : "bg-red-500/10 text-red-600 border border-red-500/20"
                      )}>
                        {item.feedback_type === 'helpful' ? 'Membantu' : 'Tidak Membantu'}
                      </span>
                      <a 
                        href={item.page_path} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                      >
                        {item.page_title || item.page_path}
                        <ExternalLink size={10} />
                      </a>
                    </div>
                    <p className="text-xs text-slate-500">
                      {new Date(item.created_at).toLocaleString('id-ID')}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getStatusIcon(item.status)}
                    <span className="text-xs font-semibold capitalize text-slate-600 dark:text-slate-400">
                      {item.status || 'pending'}
                    </span>
                  </div>
                </div>

                {item.comment && (
                  <div className="mb-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                      "{item.comment}"
                    </p>
                  </div>
                )}

                {item.admin_response && (
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-3">
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                      Respon Admin:
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {item.admin_response}
                    </p>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-200/50 dark:border-white/5">
                  {item.status !== "resolved" && (
                    <button
                      onClick={() => handleResolve(item.id)}
                      disabled={actionLoading === item.id}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-500/10 transition-colors disabled:opacity-50 flex items-center gap-1"
                    >
                      <CheckCircle size={14} /> Selesai
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={actionLoading === item.id}
                    className="p-1.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}