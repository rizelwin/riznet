'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, BadgeCheck, Send, Quote } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { HelpfulButton } from '@/components/helpful-button';
import { reviewActions } from '@/lib/api/interactions';

type Review = {
  id: string;
  rating: number;
  comment: string;
  user_email?: string;
  user_name?: string;
  is_verified: boolean;
  created_at: string;
  page_path?: string;
  helpful_count?: number;
};

const QUICK_EMOJIS = ['😀', '😍', '👍', '🔥', '✨', '🙏', '💯', '😎', '🚀', '❤️'];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState('');
  const { toast } = useToast();

  const loadReviews = async () => {
    try {
      const result = await reviewActions.getPublicReviews();
      
      if (!result.success) {
        throw new Error('Failed to fetch reviews');
      }

      const data = result.data || [];
      const sortedData = (data || []).sort((a: Review, b: Review) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setReviews(sortedData);
    } catch (err) {
      console.error('Failed to load reviews:', err);
      toast({
        title: 'Gagal memuat ulasan',
        description: 'Silakan coba lagi nanti.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
    
    // Real-time updates via Supabase Realtime
    const supabase = createClient();
    const subscription = supabase
      .channel('reviews_channel')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'reviews' }, 
        () => {
          console.log('🔄 Review updated - reloading');
          loadReviews();
        }
      )
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'helpful_votes' },
        () => {
          console.log('🔄 Vote updated - reloading');
          loadReviews();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleEmojiClick = (emoji: string) => {
    setComment((prev) => prev + emoji);
  };

  const handleVoteChange = (reviewId: string, newCount: number) => {
    setReviews(prev => 
      prev.map(r => r.id === reviewId ? { ...r, helpful_count: newCount } : r)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    const trimmedName = userName.trim();

    if (!trimmedName || trimmedName.length < 2) {
      toast({
        title: 'Nama wajib diisi',
        description: 'Silakan masukkan nama Anda (minimal 2 karakter).',
        variant: 'destructive',
      });
      return;
    }

    if (trimmedComment.length < 20) {
      toast({
        title: 'Ulasan terlalu pendek',
        description: 'Minimal 20 karakter agar ulasan lebih bermakna.',
        variant: 'destructive',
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

      const result = await reviewActions.createReview({
        rating,
        comment: trimmedComment,
        user_name: trimmedName,
        device_type: deviceType,
        page_path: '/reviews',
      });

      if (!result.success) {
        throw new Error(result.error || 'Gagal mengirim ulasan');
      }

      setComment('');
      setRating(5);
      
      toast({
        title: 'Ulasan Terkirim!',
        description: 'Terima kasih telah membagikan pengalaman Anda.',
      });

      // Reload reviews to show the new one
      await loadReviews();

    } catch (err: any) {
      console.error('Submit error:', err);
      
      let errorMessage = 'Coba lagi nanti.';
      if (err.message?.includes('429') || err.message?.includes('terlalu banyak')) {
        errorMessage = 'Terlalu banyak review. Silakan tunggu beberapa saat.';
      } else if (err.message) {
        errorMessage = err.message;
      }

      toast({
        title: 'Gagal mengirim',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const displayReviews = reviews;

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-indigo-500/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 mb-6">
            <BadgeCheck size={16} className="text-indigo-400"/>
            <span className="text-xs font-medium text-indigo-400">Ulasan Pelanggan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Ulasan Pelanggan
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-4 max-w-2xl mx-auto">
            Lihat apa kata mereka tentang layanan kami.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">{avgRating}</div>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < Math.round(Number(avgRating)) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    className={i < Math.round(Number(avgRating)) ? 'text-indigo-400' : 'text-slate-500'}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">{reviews.length} ulasan</p>
            </div>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay: 0.05 }}
          className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-3xl glass border border-white/10 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30">
              {userName ? userName.charAt(0).toUpperCase() : 'A'}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Bagikan Pengalaman Anda</h2>
              <p className="text-xs text-muted-foreground">Bantu kami meningkatkan layanan</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="userName" className="text-xs font-medium text-muted-foreground mb-2 block">
                Nama Anda <span className="text-red-500">*</span>
              </Label>
              <Input
                id="userName"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Masukkan nama Anda"
                maxLength={50}
                required
                className="glass border-white/10 rounded-xl px-4 py-3 text-sm focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500/50 transition-all placeholder:text-muted-foreground text-foreground"
              />
            </div>

            <div>
              <Label htmlFor="comment" className="text-xs font-medium text-muted-foreground mb-2 block">Ulasan Anda</Label>
              <Textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ceritakan pengalaman Anda dengan layanan kami..."
                rows={4}
                className="glass border-white/10 rounded-xl resize-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500/50 transition-all placeholder:text-muted-foreground min-h-[120px] text-sm leading-relaxed text-foreground"
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-muted-foreground">Minimal 20 karakter</p>
                <p className="text-xs text-muted-foreground">{comment.length} karakter</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground">Rating:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-all hover:scale-125 focus:outline-none"
                      aria-label={`Beri bintang ${star}`}
                    >
                      <Star
                        size={22}
                        fill={rating >= star ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        className={rating >= star ? 'text-indigo-400' : 'text-slate-600'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {QUICK_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleEmojiClick(emoji)}
                    className="text-lg hover:scale-125 transition-all p-1.5 rounded-lg hover:bg-white/5"
                    title={`Tambahkan ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                disabled={submitting || comment.trim().length < 20 || userName.trim().length < 2}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-8 py-3 h-auto disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105"
              >
                {submitting ? (
                  <span className="animate-pulse">Mengirim...</span>
                ) : (
                  <>
                    <span>Kirim Ulasan</span>
                    <Send size={16}/>
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.section>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent"/>
              <p className="text-sm text-muted-foreground mt-4">Memuat ulasan...</p>
            </motion.div>
          ) : displayReviews.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="text-center py-20 border border-dashed border-white/20 rounded-3xl glass"
            >
              <Quote size={48} className="mx-auto mb-4 text-muted-foreground"/>
              <p className="text-foreground font-semibold text-lg">Belum ada ulasan</p>
              <p className="text-muted-foreground text-sm mt-2">Jadilah yang pertama membagikan pengalaman Anda!</p>
            </motion.div>
          ) : (
            <motion.div 
              key="list" 
              layout 
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"/>
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Ulasan Terbaru</h2>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"/>
              </div>

              {displayReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02, duration: 0.15 }}
                  className="group relative p-6 rounded-2xl glass border border-white/10 hover:border-indigo-500/30 transition-all duration-150 shadow-lg hover:shadow-indigo-500/10"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-white/10 flex items-center justify-center text-indigo-400 font-bold text-base shadow-lg">
                        {(review.user_name || 'A').charAt(0).toUpperCase()}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="font-semibold text-foreground text-base truncate">
                          {review.user_name || 'Pengguna Anonim'}
                        </span>
                        {review.is_verified && (
                          <BadgeCheck size={16} className="text-indigo-400 fill-indigo-400/10"/>
                        )}
                        <span className="text-muted-foreground text-sm">·</span>
                        <span className="text-muted-foreground text-sm">
                          {new Date(review.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < review.rating ? 'currentColor' : 'none'}
                            stroke="currentColor"
                            className={i < review.rating ? 'text-indigo-400' : 'text-slate-600'}
                          />
                        ))}
                      </div>

                      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap break-words font-medium mb-4">
                        {review.comment}
                      </p>

                      <div className="flex items-center gap-2">
                        <HelpfulButton 
                          reviewId={review.id}
                          initialCount={review.helpful_count || 0}
                          onVoteChange={(newCount: number) => handleVoteChange(review.id, newCount)}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}