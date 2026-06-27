"use client";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import { MessageCircle, CheckCircle, Clock, AlertCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Feedback {
  id: string;
  user_name: string;
  message: string;
  status: string;
  admin_response: string | null;
  created_at: string;
}

export function FeedbackClient() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const result = await adminApi.getFeedbacks();
      
      if (result.success) {
        setFeedbacks(result.data || []);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error("Failed to load feedback", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleResolve = async (feedbackId: string) => {
    const response = prompt("Enter admin response:");
    if (!response) return;

    try {
      setActionLoading(feedbackId);
      const result = await adminApi.resolveFeedback(feedbackId, response);
      
      if (result.success) {
        toast.success("Feedback resolved");
        await fetchFeedbacks();
      }
    } catch (error: any) {
      toast.error("Failed to resolve", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (feedbackId: string) => {
    if (!confirm("Delete this feedback?")) return;

    try {
      setActionLoading(feedbackId);
      const result = await adminApi.deleteFeedback(feedbackId);
      
      if (result.success) {
        toast.success("Feedback deleted");
        await fetchFeedbacks();
      }
    } catch (error: any) {
      toast.error("Failed to delete", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusIcon = (status: string) => {
    if (status === "resolved") return <CheckCircle size={16} className="text-green-500" />;
    if (status === "pending") return <Clock size={16} className="text-amber-500" />;
    return <AlertCircle size={16} className="text-red-500" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50" />
            <MessageCircle className="relative text-blue-500" size={32} />
          </div>
          Feedback
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Review and manage user feedback
        </p>
      </div>

      <GlassCard>
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading feedback...</p>
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No feedback yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {feedbacks.map((feedback) => (
              <div
                key={feedback.id}
                className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {feedback.user_name || "Anonymous"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(feedback.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(feedback.status || "pending")}
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-semibold capitalize",
                      feedback.status === "resolved" ? "bg-green-500/10 text-green-600" :
                      feedback.status === "pending" ? "bg-amber-500/10 text-amber-600" :
                      "bg-red-500/10 text-red-600"
                    )}>
                      {feedback.status || "pending"}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                  {feedback.message}
                </p>

                {feedback.admin_response && (
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-3">
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                      Admin Response:
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {feedback.admin_response}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  {feedback.status !== "resolved" && (
                    <button
                      onClick={() => handleResolve(feedback.id)}
                      disabled={actionLoading === feedback.id}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-500/10 transition-colors disabled:opacity-50"
                    >
                      Resolve
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(feedback.id)}
                    disabled={actionLoading === feedback.id}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={14} />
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
