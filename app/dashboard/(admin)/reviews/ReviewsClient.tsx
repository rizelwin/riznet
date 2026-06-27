"use client";
import { useEffect, useState, useCallback } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import {
  Star, Search, CheckCircle2, XCircle, Trash2,
  Shield, Clock, BadgeCheck, AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  status: string;
  is_verified: boolean;
  is_featured: boolean;
  is_deleted: boolean;
  helpful_count: number;
  created_at: string;
}

export function ReviewsClient() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "approved" | "pending" | "rejected">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const result = await adminApi.getReviews({
        status: filter !== "all" ? filter : undefined,
      });

      if (result.success) {
        setReviews(result.data || []);
      }
    } catch (error: any) {
      console.error("Error fetching reviews:", error);
      toast.error("Failed to load reviews", { description: error.message });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleApprove = useCallback(async (reviewId: string) => {
    try {
      setActionLoading(reviewId);
      const result = await adminApi.moderateReview(reviewId, "approve");
      
      if (result.success) {
        toast.success("Review approved");
        await fetchReviews();
      }
    } catch (error: any) {
      toast.error("Failed to approve review", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchReviews]);

  const handleReject = useCallback(async (reviewId: string) => {
    try {
      setActionLoading(reviewId);
      const result = await adminApi.moderateReview(reviewId, "reject");
      
      if (result.success) {
        toast.success("Review rejected");
        await fetchReviews();
      }
    } catch (error: any) {
      toast.error("Failed to reject review", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchReviews]);

  const handleFeature = useCallback(async (reviewId: string) => {
    try {
      setActionLoading(reviewId);
      const result = await adminApi.moderateReview(reviewId, "feature");
      
      if (result.success) {
        toast.success("Review featured");
        await fetchReviews();
      }
    } catch (error: any) {
      toast.error("Failed to feature review", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchReviews]);

  const handleDelete = useCallback(async (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    
    try {
      setActionLoading(reviewId);
      const result = await adminApi.moderateReview(reviewId, "delete");
      
      if (result.success) {
        toast.success("Review deleted");
        await fetchReviews();
      }
    } catch (error: any) {
      toast.error("Failed to delete review", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchReviews]);

  const filteredReviews = reviews.filter(r => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return r.user_name?.toLowerCase().includes(q) || r.comment?.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/25">
              <Star className="text-white" size={24} fill="currentColor" />
            </div>
            Reviews
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Moderate customer reviews
          </p>
        </div>
      </div>

      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "pending", "approved", "rejected"] as const).map((f) => (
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
            <p className="text-sm text-slate-500">Loading reviews...</p>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <Star size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No reviews found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className={cn(
                  "p-5 rounded-2xl border transition-all",
                  review.is_featured
                    ? "bg-amber-50/50 dark:bg-amber-500/5 border-amber-200 dark:border-amber-500/20"
                    : "bg-white/50 dark:bg-white/5 border-slate-200/50 dark:border-white/10"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-semibold">
                      {review.user_name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-900 dark:text-white">{review.user_name}</p>
                        {review.is_verified && <BadgeCheck size={16} className="text-blue-500" />}
                        {review.is_featured && <Star size={14} className="text-amber-500 fill-amber-500" />}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < review.rating ? "text-amber-500 fill-amber-500" : "text-slate-300"}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-semibold capitalize",
                    review.status === "approved" ? "bg-green-500/10 text-green-600" :
                    review.status === "rejected" ? "bg-red-500/10 text-red-600" :
                    "bg-amber-500/10 text-amber-600"
                  )}>
                    {review.status}
                  </span>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">{review.comment}</p>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    {new Date(review.created_at).toLocaleString()} · {review.helpful_count} helpful
                  </p>
                  <div className="flex gap-2">
                    {review.status !== "approved" && (
                      <button
                        onClick={() => handleApprove(review.id)}
                        disabled={actionLoading === review.id}
                        className="p-2 rounded-lg hover:bg-green-500/10 transition-colors disabled:opacity-50"
                        title="Approve"
                      >
                        <CheckCircle2 size={16} className="text-green-500" />
                      </button>
                    )}
                    {review.status !== "rejected" && (
                      <button
                        onClick={() => handleReject(review.id)}
                        disabled={actionLoading === review.id}
                        className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                        title="Reject"
                      >
                        <XCircle size={16} className="text-red-500" />
                      </button>
                    )}
                    <button
                      onClick={() => handleFeature(review.id)}
                      disabled={actionLoading === review.id}
                      className="p-2 rounded-lg hover:bg-amber-500/10 transition-colors disabled:opacity-50"
                      title="Feature"
                    >
                      <Star size={16} className="text-amber-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      disabled={actionLoading === review.id}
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
