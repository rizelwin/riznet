'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, BadgeCheck, Smile, Send } from 'lucide-react';

type Review = {
  id: string;
  rating: number;
  comment: string;
  user_email?: string;
  user_name?: string;
  is_verified: boolean;
  created_at: string;
  page_path?: string;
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
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'get_public_reviews' }),
      });

      if (!res.ok) throw new Error('Failed to fetch reviews');
      const { data } = await res.json();
      // Sort by newest first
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
  }, []);

  const handleEmojiClick = (emoji: string) => {
    setComment((prev) => prev + emoji);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    const trimmedName = userName.trim();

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

      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_review',
          payload: {
            rating,
            comment: trimmedComment,
            user_name: trimmedName || 'Pengguna Anonim',
            device_type: deviceType,
            page_path: '/reviews',
          },
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Gagal mengirim ulasan');
      }

      setComment('');
      setUserName('');
      setRating(5);
      toast({
        title: 'Ulasan Terkirim!',
        description: 'Terima kasih telah membagikan pengalaman Anda.',
      });
      loadReviews();
    } catch (err: any) {
      console.error('Submit error:', err);
      toast({
        title: 'Gagal mengirim',
        description: err.message || 'Coba lagi nanti.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const verifiedReviews = reviews.filter((r) => r.is_verified);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
      <div className="container mx-auto px-4 py-8 max-w-2xl">

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 border-b border-white/10 pb-6"
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Ulasan Pelanggan</h1>
            <p className="text-sm text-gray-400 mt-1">
              Lihat apa kata mereka tentang layanan kami.
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{avgRating}</div>
            <div className="flex items-center justify-end gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.round(Number(avgRating)) ? '#fbbf24' : 'none'}
                  stroke={i < Math.round(Number(avgRating)) ? '#fbbf24' : '#4b5563'}
                  className="transition-colors"
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">{reviews.length} ulasan terverifikasi</p>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-10 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <form onSubmit={handleSubmit} className="flex gap-4">
            {/* Avatar Placeholder */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">
                {userName ? userName.charAt(0).toUpperCase() : 'A'}
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <Input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Nama Anda (opsional)"
                  maxLength={50}
                  className="bg-transparent border-0 border-b border-white/10 rounded-none px-0 py-2 text-sm focus-visible:ring-0 focus-visible:border-indigo-500 transition-colors placeholder:text-gray-600"
                />
              </div>

              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Apa pengalaman Anda dengan layanan kami?"
                rows={3}
                className="bg-transparent border-0 resize-none focus-visible:ring-0 px-0 py-2 text-base placeholder:text-gray-600 min-h-[80px]"
              />

              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-500 mr-2">Nilai:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110 focus:outline-none"
                      aria-label={`Beri bintang ${star}`}
                    >
                      <Star
                        size={18}
                        fill={rating >= star ? '#fbbf24' : 'none'}
                        stroke={rating >= star ? '#fbbf24' : '#4b5563'}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {QUICK_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleEmojiClick(emoji)}
                      className="text-lg hover:scale-125 transition-transform p-1 rounded-md hover:bg-white/10"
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
                  disabled={submitting || comment.trim().length < 20}
                  className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-1.5 h-9 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                >
                  {submitting ? (
                    <span className="animate-pulse">Mengirim...</span>
                  ) : (
                    <>
                      <span>Kirim</span>
                      <Send size={16} />
                    </>
                  )}
                </Button>
              </div>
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
              className="flex justify-center py-12"
            >
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
            </motion.div>
          ) : verifiedReviews.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 border border-dashed border-white/10 rounded-2xl"
            >
              <div className="text-4xl mb-4 opacity-50">💬</div>
              <p className="text-gray-300 font-medium text-lg">Belum ada ulasan</p>
              <p className="text-gray-500 text-sm mt-1">Jadilah yang pertama membagikan pengalaman Anda!</p>
            </motion.div>
          ) : (
            <motion.div 
              key="list" 
              layout 
              className="space-y-0"
            >
              {verifiedReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex gap-4 p-4 border-b border-white/10 hover:bg-white/[0.02] transition-colors cursor-default"
                >
                  {/* Reviewer Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/5 flex items-center justify-center text-zinc-300 font-bold text-sm">
                      {(review.user_name || 'A').charAt(0).toUpperCase()}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Header: Name, Verified, Date */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-white text-[15px] truncate">
                        {review.user_name || 'Pengguna Anonim'}
                      </span>
                      {review.is_verified && (
                        <BadgeCheck size={16} className="text-sky-500 fill-sky-500/10" />
                      )}
                      <span className="text-gray-500 text-[15px]">·</span>
                      <span className="text-gray-500 text-[15px] hover:underline cursor-pointer">
                        {new Date(review.created_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <p className="text-[15px] text-gray-200 mt-1 leading-relaxed whitespace-pre-wrap break-words">
                      {review.comment}
                    </p>

                    <div className="flex items-center gap-1 mt-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < review.rating ? '#fbbf24' : 'none'}
                          stroke={i < review.rating ? '#fbbf24' : '#3f3f46'}
                        />
                      ))}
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