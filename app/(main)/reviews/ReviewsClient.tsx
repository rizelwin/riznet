'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Send, Loader2, Image as ImageIcon, X, Upload,
  MessageSquare, TrendingUp, Award, Sparkles, Filter,
  Search, Clock, BadgeCheck, ChevronDown,
  RefreshCw, AlertCircle, CheckCircle2, Camera,
  Trash2, Eye, Quote, Shield, Heart, Zap, Building2,
  Globe, Users, TrendingUp as TrendingUpIcon, MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { 
  getPublicReviews, 
  reviewActions,
  type Review,
  type ReviewImage
} from '@/lib/api/reviews';
import { submitReviewAction } from '@/lib/actions/reviews';
import { ReviewCard } from '@/components/review-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';

const MAX_IMAGES = 5;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const QUICK_TAGS = ['Pelayanan Bagus', 'Cepat', 'Profesional', 'Recommended', 'Ramah', 'Bergaransi'];

type SortOption = 'newest' | 'oldest' | 'helpful' | 'rating';
type RatingFilter = 'all' | '1' | '2' | '3' | '4' | '5';

interface ReviewStats {
  total: number;
  avgRating: number;
  ratingDistribution: Record<number, number>;
}

interface ReviewsClientProps {
  initialReviews: Review[];
  isReviewsEnabled: boolean;
}

export function ReviewsClient({ initialReviews, isReviewsEnabled: initialEnabled }: ReviewsClientProps) {
  const { user, profile } = useAuth();
  const supabase = useMemo(() => createClient(), []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [stats, setStats] = useState<ReviewStats>({
    total: initialReviews.length,
    avgRating: initialReviews.length > 0 
      ? initialReviews.reduce((sum, r) => sum + r.rating, 0) / initialReviews.length 
      : 0,
    ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [realtimeConnected, setRealtimeConnected] = useState(false);
  
  const [isReviewsEnabled, setIsReviewsEnabled] = useState(initialEnabled);
  
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (initialReviews.length > 0) {
      const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      initialReviews.forEach(r => {
        distribution[r.rating] = (distribution[r.rating] || 0) + 1;
      });
      setStats(prev => ({ ...prev, ratingDistribution: distribution }));
    }
  }, [initialReviews]);

  useEffect(() => {
    const channel = supabase
      .channel('review-settings-channel')
      .on(
        'postgres_changes',
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'site_settings',
          filter: 'key=eq.reviews_enabled'
        },
        (payload) => {
          const newValue = (payload.new.value as { enabled: boolean }).enabled ?? true;
          setIsReviewsEnabled(newValue);
          if (!newValue) {
            toast.info('Fitur review telah dinonaktifkan', {
              description: 'Administrator telah menonaktifkan fitur review.'
            });
          }
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setRealtimeConnected(true);
        } else {
          setRealtimeConnected(false);
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const fetchReviews = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      
      const result = await getPublicReviews({
        limit: 100,
        sort: sortBy === 'newest' ? 'newest' : sortBy === 'oldest' ? 'oldest' : sortBy === 'helpful' ? 'helpful' : 'rating',
      });

      let filteredData = result.data || [];

      if (ratingFilter !== 'all') {
        filteredData = filteredData.filter(r => r.rating === parseInt(ratingFilter));
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filteredData = filteredData.filter(r => 
          r.user_name?.toLowerCase().includes(q) || 
          r.comment?.toLowerCase().includes(q)
        );
      }

      setReviews(filteredData);

      const allReviews = result.data || [];
      const avgRating = allReviews.length > 0
        ? allReviews.reduce((sum: number, r: Review) => sum + r.rating, 0) / allReviews.length
        : 0;

      const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      allReviews.forEach(r => {
        distribution[r.rating] = (distribution[r.rating] || 0) + 1;
      });

      setStats({
        total: allReviews.length,
        avgRating,
        ratingDistribution: distribution,
      });
    } catch (error: any) {
      toast.error('Gagal memuat review', { 
        description: error.message,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [sortBy, ratingFilter, searchQuery]);

  useEffect(() => {
    if (isReviewsEnabled) {
      fetchReviews();
    }
  }, [fetchReviews, isReviewsEnabled]);

  useEffect(() => {
    if (user && profile) {
      setUserName(profile.full_name || user.user_metadata?.full_name || '');
      setUserEmail(user.email || '');
    }
  }, [user, profile]);

  const handleImageSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (images.length + files.length > MAX_IMAGES) {
      toast.error(`Maksimal ${MAX_IMAGES} gambar`, {
        description: 'Hapus beberapa gambar terlebih dahulu',
      });
      return;
    }

    const validFiles = files.filter(file => {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        toast.error('Format tidak valid', {
          description: 'Hanya JPG, PNG, WebP, dan GIF yang diperbolehkan',
        });
        return false;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        toast.error('File terlalu besar', {
          description: 'Maksimal 5MB per gambar',
        });
        return false;
      }

      return true;
    });

    const newPreviews = validFiles.map(file => URL.createObjectURL(file));
    
    setImages(prev => [...prev, ...validFiles]);
    setImagePreviews(prev => [...prev, ...newPreviews]);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [images.length]);

  const handleRemoveImage = useCallback((index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const handleTagClick = useCallback((tag: string) => {
    setComment(prev => {
      const separator = prev.length > 0 && !prev.endsWith(' ') ? ' ' : '';
      return prev + separator + tag + ' ';
    });
  }, []);

  const handleSubmitReview = useCallback(async () => {
    if (!userName.trim() || userName.trim().length < 2) {
      toast.error('Nama wajib diisi', {
        description: 'Minimal 2 karakter',
      });
      return;
    }

    if (!comment.trim() || comment.trim().length < 20) {
      toast.error('Komentar terlalu pendek', {
        description: 'Minimal 20 karakter',
      });
      return;
    }

    if (rating < 1 || rating > 5) {
      toast.error('Rating tidak valid', {
        description: 'Rating harus antara 1 hingga 5',
      });
      return;
    }

    setSubmitting(true);
    try {
      const deviceType = typeof window !== 'undefined'
        ? /Android|iPhone|iPad/.test(navigator.userAgent)
          ? navigator.userAgent.includes('Android') ? 'Android' : 'iOS'
          : 'Desktop'
        : 'General Service';

      const formData = new FormData();
      formData.append('user_name', userName.trim());
      formData.append('user_email', userEmail.trim() || '');
      formData.append('rating', rating.toString());
      formData.append('comment', comment.trim());
      formData.append('device_type', deviceType);
      formData.append('page_path', '/reviews');

      const result = await submitReviewAction(formData);

      if (result.success) {
        toast.success('Review berhasil dikirim!', {
          description: 'Terima kasih atas ulasan Anda. Review akan tampil setelah disetujui admin.',
          icon: <CheckCircle2 className="w-4 h-4 text-green-500" />,
          duration: 5000,
        });

        setShowSubmitDialog(false);
        setUserName('');
        setUserEmail('');
        setRating(5);
        setComment('');
        setImages([]);
        setImagePreviews(prev => {
          prev.forEach(url => URL.revokeObjectURL(url));
          return [];
        });
        
      } else {
        throw new Error(result.message);
      }

    } catch (error: any) {
      let errorMessage = 'Coba lagi nanti.';
      if (error.message?.includes('429') || error.message?.includes('terlalu banyak')) {
        errorMessage = 'Terlalu banyak review. Silakan tunggu beberapa saat.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast.error('Gagal mengirim review', {
        description: errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  }, [userName, userEmail, rating, comment, images]);

  const handleVote = useCallback(async (reviewId: string, voteType: 'helpful' | 'not_helpful') => {
    try {
      await reviewActions.voteReview(reviewId, voteType);
      await fetchReviews();
    } catch (error: any) {
      toast.error('Gagal memperbarui status vote', {
        description: error.message || 'Silakan coba lagi',
      });
    }
  }, [fetchReviews]);

  const handleRefresh = useCallback(async () => {
    await fetchReviews(true);
    toast.success('Data review diperbarui');
  }, [fetchReviews]);

  const ratingStars = useMemo(() => {
    return [...Array(5)].map((_, i) => {
      const starValue = i + 1;
      const isFilled = hoverRating ? starValue <= hoverRating : starValue <= rating;
      
      return (
        <motion.button
          key={i}
          type="button"
          onClick={() => setRating(starValue)}
          onMouseEnter={() => setHoverRating(starValue)}
          onMouseLeave={() => setHoverRating(0)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="transition-all focus:outline-none"
          aria-label={`Beri bintang ${starValue}`}
        >
          <Star
            size={32}
            fill={isFilled ? 'currentColor' : 'none'}
            className={cn(
              'transition-colors',
              isFilled ? 'text-amber-500' : 'text-gray-300 dark:text-gray-600'
            )}
          />
        </motion.button>
      );
    });
  }, [rating, hoverRating]);

  const statsCards = useMemo(() => {
    return [
      {
        label: 'Total Reviews',
        value: stats.total,
        icon: MessageSquare,
        color: 'text-blue-600 dark:text-blue-400',
        bgColor: 'bg-blue-50 dark:bg-blue-950/50',
      },
      {
        label: 'Average Rating',
        value: stats.avgRating.toFixed(1),
        icon: Star,
        color: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-950/50',
      },
      {
        label: '5 Star Reviews',
        value: stats.ratingDistribution[5] || 0,
        icon: Award,
        color: 'text-green-600 dark:text-green-400',
        bgColor: 'bg-green-50 dark:bg-green-950/50',
      },
      {
        label: 'Happy Customers',
        value: reviews.filter(r => r.rating >= 4).length,
        icon: Heart,
        color: 'text-purple-600 dark:text-purple-400',
        bgColor: 'bg-purple-50 dark:bg-purple-950/50',
      },
    ];
  }, [stats, reviews]);

  if (!isReviewsEnabled) {
    return (
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm"
        >
          <MessageCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Review Dinonaktifkan
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Fitur review saat ini sedang dinonaktifkan oleh administrator. Silakan cek kembali nanti.
          </p>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="border-slate-200 dark:border-slate-700"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Cek Kembali
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
              Customer Reviews
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
              Read authentic experiences from our valued customers about our professional phone and laptop repair services
            </p>

            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white">
                  {stats.avgRating.toFixed(1)}
                </div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill={i < Math.round(stats.avgRating) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      className={i < Math.round(stats.avgRating) ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'}
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  {stats.total} reviews
                </p>
              </div>
            </div>

            <Button
              onClick={() => setShowSubmitDialog(true)}
              size="lg"
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-semibold px-8 py-3 h-auto shadow-sm hover:shadow-md transition-all"
            >
              <Send className="w-5 h-5 mr-2" />
              Write a Review
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                  <div className={cn("p-3 rounded-xl w-fit mb-4", stat.bgColor)}>
                    <Icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 mb-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUpIcon className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            Rating Distribution
          </h3>
          
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.ratingDistribution[star] || 0;
              const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
              
              return (
                <div key={star} className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-20">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {star}
                    </span>
                    <Star size={16} className="text-amber-500 fill-amber-500" />
                  </div>
                  
                  <div className="flex-1">
                    <Progress value={percentage} className="h-3" />
                  </div>
                  
                  <div className="w-24 text-right">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {count}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                      ({percentage.toFixed(0)}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger className="w-[180px] bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="helpful">Most Helpful</SelectItem>
                  <SelectItem value="rating">Highest Rating</SelectItem>
                </SelectContent>
              </Select>

              <Select value={ratingFilter} onValueChange={(v) => setRatingFilter(v as RatingFilter)}>
                <SelectTrigger className="w-[150px] bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                  <SelectValue placeholder="Rating" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                </SelectContent>
              </Select>

              <Button
                onClick={handleRefresh}
                variant="outline"
                size="sm"
                disabled={refreshing}
                className="border-slate-200 dark:border-slate-700"
              >
                <RefreshCw className={cn(
                  "w-4 h-4",
                  refreshing && "animate-spin"
                )} />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <div className={cn(
              "w-2 h-2 rounded-full",
              realtimeConnected ? "bg-green-500 animate-pulse" : "bg-red-500"
            )} />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {realtimeConnected ? 'Live updates active' : 'Offline mode'}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            <Loader2 className="w-12 h-12 animate-spin text-slate-700 dark:text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm"
          >
            <Quote size={64} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              No reviews yet
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
              {searchQuery || ratingFilter !== 'all'
                ? 'Try adjusting your filters or search query'
                : 'Be the first to share your experience with our services!'}
            </p>
            <Button
              onClick={() => setShowSubmitDialog(true)}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100"
            >
              <Send className="w-4 h-4 mr-2" />
              Write a Review
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Showing {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </p>
            </div>

            <AnimatePresence mode="popLayout">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ReviewCard
                    id={review.id}
                    name={review.user_name}
                    device={review.device_type || undefined}
                    rating={review.rating}
                    comment={review.comment}
                    date={new Date(review.created_at).toLocaleDateString('en-US', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                    isVerified={review.is_verified}
                    isAdmin={review.user_id === 'admin-user-id'}
                    helpfulCount={review.helpful_count}
                    images={review.images}
                    createdAt={review.created_at}
                    onVote={handleVote}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl text-slate-900 dark:text-white">
              <MessageSquare className="w-6 h-6 text-slate-700 dark:text-slate-300" />
              Write a Review
            </DialogTitle>
            <DialogDescription className="text-base text-slate-500 dark:text-slate-400">
              Share your experience with our services
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-900 dark:text-white">
                Rating <span className="text-red-500">*</span>
              </Label>
              <div className="flex items-center gap-3">
                {ratingStars}
                <span className="ml-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-900 dark:text-white">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Your name"
                maxLength={50}
                className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-900 dark:text-white">Email (Optional)</Label>
              <Input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="email@example.com"
                className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-900 dark:text-white">
                Review <span className="text-red-500">*</span>
              </Label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about your experience with our services..."
                rows={5}
                maxLength={1000}
                className="resize-none bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              />
              <div className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                  {QUICK_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagClick(tag)}
                      className="text-xs px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {comment.length}/1000
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-slate-900 dark:text-white">Images (Optional, max {MAX_IMAGES})</Label>
              
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {imagePreviews.map((preview, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden group">
                    <img
                      src={preview}
                      alt={`Preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                
                {images.length < MAX_IMAGES && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 flex flex-col items-center justify-center gap-2 transition-colors bg-slate-50 dark:bg-slate-800"
                  >
                    <Camera className="w-6 h-6 text-slate-400" />
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Upload
                    </span>
                  </button>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                multiple
                onChange={handleImageSelect}
                className="hidden"
              />
              
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Formats: JPG, PNG, WebP, GIF. Max 5MB per image.
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button
                variant="outline"
                onClick={() => {
                  setShowSubmitDialog(false);
                  setUserName('');
                  setUserEmail('');
                  setRating(5);
                  setComment('');
                  setImages([]);
                  setImagePreviews(prev => {
                    prev.forEach(url => URL.revokeObjectURL(url));
                    return [];
                  });
                }}
                disabled={submitting}
                className="flex-1 border-slate-200 dark:border-slate-700"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitReview}
                disabled={submitting || !userName.trim() || !comment.trim() || rating < 1}
                className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Review
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}