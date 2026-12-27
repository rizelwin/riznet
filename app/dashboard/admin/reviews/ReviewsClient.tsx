'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, Search, CheckCircle2, XCircle, Trash2,
  Clock, BadgeCheck, AlertCircle, Eye, RefreshCw,
  Image as ImageIcon, MoreVertical, Copy, ChevronDown, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { getAdminReviews, getReviewStats, reviewActions, type Review } from '@/lib/api/reviews';
import { 
  updateReviewStatusAction, 
  deleteReviewAction 
} from '@/lib/actions/reviews';
import { GlassCard } from '../../_components/cards/GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

type FilterStatus = 'all' | 'pending' | 'approved' | 'rejected' | 'spam';
type SortOption = 'newest' | 'oldest' | 'rating-high' | 'rating-low' | 'helpful';

interface ReviewsClientProps {
  initialReviews: Review[];
}

export function ReviewsClient({ initialReviews }: ReviewsClientProps) {
  const supabase = useMemo(() => createClient(), []);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  const fetchReviews = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const statusParam = filter !== 'all' ? filter : undefined;
      const result = await getAdminReviews({ status: statusParam, limit: 100 });
      
      let filteredData = result.data || [];
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filteredData = filteredData.filter(r =>
          r.user_name?.toLowerCase().includes(q) ||
          r.comment?.toLowerCase().includes(q) ||
          r.user_email?.toLowerCase().includes(q)
        );
      }

      filteredData.sort((a, b) => {
        switch (sortBy) {
          case 'oldest': return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          case 'rating-high': return b.rating - a.rating;
          case 'rating-low': return a.rating - b.rating;
          case 'helpful': return (b.helpful_count || 0) - (a.helpful_count || 0);
          default: return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        }
      });

      setReviews(filteredData);
    } catch (error: any) {
      toast.error('Gagal memuat review', { description: error.message });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [filter, sortBy, searchQuery]);

  const fetchStats = useCallback(async () => {
    try {
      const data = await getReviewStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    fetchStats();
  }, [fetchReviews, fetchStats]);

  useEffect(() => {
    const channel = supabase
      .channel('admin-reviews-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reviews' }, () => {
        fetchReviews();
        fetchStats();
      })
      .subscribe((status) => setRealtimeConnected(status === 'SUBSCRIBED'));

    return () => { supabase.removeChannel(channel); };
  }, [supabase, fetchReviews, fetchStats]);

  const handleApprove = useCallback(async (reviewId: string) => {
    try {
      setActionLoading(reviewId);
      const result = await updateReviewStatusAction(reviewId, 'approved');
      if (result.success) {
        toast.success('Review disetujui', { icon: <CheckCircle2 className="w-4 h-4 text-green-500" /> });
        await fetchReviews();
        await fetchStats();
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error('Gagal menyetujui review', { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchReviews, fetchStats]);

  const handleReject = useCallback(async () => {
    if (!selectedReview) return;
    try {
      setActionLoading(selectedReview.id);
      const result = await updateReviewStatusAction(selectedReview.id, 'rejected', rejectReason);
      if (result.success) {
        toast.success('Review ditolak', { icon: <XCircle className="w-4 h-4 text-red-500" /> });
        setShowRejectDialog(false);
        setRejectReason('');
        setSelectedReview(null);
        await fetchReviews();
        await fetchStats();
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error('Gagal menolak review', { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [selectedReview, rejectReason, fetchReviews, fetchStats]);

  const handleDelete = useCallback(async () => {
    if (!selectedReview) return;
    try {
      setActionLoading(selectedReview.id);
      const result = await deleteReviewAction(selectedReview.id);
      if (result.success) {
        toast.success('Review dihapus permanen', { icon: <Trash2 className="w-4 h-4 text-red-500" /> });
        setShowDeleteDialog(false);
        setSelectedReview(null);
        await fetchReviews();
        await fetchStats();
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error('Gagal menghapus review', { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [selectedReview, fetchReviews, fetchStats]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
      case 'spam': return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      default: return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/25">
              <Star className="text-white" size={24} fill="currentColor" />
            </div>
            Reviews Management
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Moderate and manage customer reviews</p>
        </div>
        <Button onClick={() => fetchReviews(true)} variant="outline" size="sm" disabled={refreshing} className="border-zinc-700">
          <RefreshCw className={cn("w-4 h-4 mr-2", refreshing && "animate-spin")} /> Refresh
        </Button>
      </div>

      {/* Filter & Search */}
      <GlassCard>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or comment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={filter} onValueChange={(v) => setFilter(v as FilterStatus)}>
              <SelectTrigger className="w-[150px] bg-white/50 dark:bg-white/5 border-slate-200/50 dark:border-white/10">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" /></div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-12 text-slate-500">No reviews found</div>
          ) : (
            <AnimatePresence mode="popLayout">
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-5 rounded-2xl border bg-white/50 dark:bg-white/5 border-slate-200/50 dark:border-white/10 hover:border-blue-400/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                        {review.user_name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-900 dark:text-white truncate">{review.user_name}</p>
                          {review.is_verified && <BadgeCheck size={16} className="text-blue-500 flex-shrink-0" />}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} className={i < review.rating ? "text-amber-500 fill-amber-500" : "text-slate-300"} />
                            ))}
                          </div>
                          <Badge className={cn("text-xs", getStatusColor(review.status))}>{review.status}</Badge>
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => { setSelectedReview(review); setShowDetailModal(true); }}>
                          <Eye size={16} className="mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {review.status !== 'approved' && (
                          <DropdownMenuItem onClick={() => handleApprove(review.id)} disabled={actionLoading === review.id}>
                            <CheckCircle2 size={16} className="mr-2 text-green-500" /> Approve
                          </DropdownMenuItem>
                        )}
                        {review.status !== 'rejected' && (
                          <DropdownMenuItem onClick={() => { setSelectedReview(review); setShowRejectDialog(true); }} disabled={actionLoading === review.id}>
                            <XCircle size={16} className="mr-2 text-red-500" /> Reject
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => { setSelectedReview(review); setShowDeleteDialog(true); }} disabled={actionLoading === review.id} className="text-red-600">
                          <Trash2 size={16} className="mr-2" /> Delete Permanently
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-4 whitespace-pre-wrap leading-relaxed">{review.comment}</p>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-white/10">
                    <span className="text-xs text-slate-500">{new Date(review.created_at).toLocaleString('id-ID')}</span>
                    <div className="flex gap-1">
                      {review.status !== 'approved' && (
                        <Button onClick={() => handleApprove(review.id)} disabled={actionLoading === review.id} size="sm" variant="ghost" className="h-8 px-3 hover:bg-green-500/10 text-green-600">
                          {actionLoading === review.id ? <RefreshCw size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                        </Button>
                      )}
                      {review.status !== 'rejected' && (
                        <Button onClick={() => { setSelectedReview(review); setShowRejectDialog(true); }} disabled={actionLoading === review.id} size="sm" variant="ghost" className="h-8 px-3 hover:bg-red-500/10 text-red-600">
                          <XCircle size={14}/>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </GlassCard>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-red-600"><AlertCircle className="w-5 h-5" /> Delete Review Permanently?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={!!actionLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={!!actionLoading} className="bg-red-600 hover:bg-red-700">
              {actionLoading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Trash2 className="w-4 h-4 mr-2" />} Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600"><XCircle className="w-5 h-5" /> Reject Review</DialogTitle>
            <DialogDescription>Provide a reason for rejecting this review (optional)</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="e.g., Inappropriate content, spam..." rows={3} />
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { setShowRejectDialog(false); setRejectReason(''); }} disabled={!!actionLoading} className="flex-1">Cancel</Button>
              <Button onClick={handleReject} disabled={!!actionLoading} className="flex-1 bg-red-600 hover:bg-red-700">
                {actionLoading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <XCircle className="w-4 h-4 mr-2" />} Reject
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}