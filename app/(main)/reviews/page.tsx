'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './reviews.module.css';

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
      setReviews(data || []);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    const trimmedName = userName.trim();

    if (trimmedComment.length < 20) {
      toast({
        title: 'Ulasan terlalu pendek',
        description: 'Minimal 20 karakter.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);
    try {
      const deviceType = typeof window !== 'undefined'
        ? /Android|iPhone|iPad/.test(navigator.userAgent)
          ? navigator.userAgent.includes('Android')
            ? 'Android'
            : 'iOS'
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
            user_name: trimmedName || 'Pelanggan',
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
        title: 'Terima kasih! 🎉',
        description: 'Ulasan Anda telah berhasil dikirim.',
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
    <>
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Ulasan Pelanggan
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pendapat jujur dari pelanggan yang telah menggunakan layanan kami.
          </p>

          <div className="mt-6 flex flex-col items-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              {avgRating}
            </div>
            <div className="flex gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i < Math.round(Number(avgRating)) ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  className={i < Math.round(Number(avgRating)) ? 'text-indigo-400' : 'text-gray-600'}
                />
              ))}
            </div>
            {/* ✅ Jumlah review JUJUR dari database */}
            <p className="text-sm text-gray-500 mt-2">
              Berdasarkan {reviews.length} ulasan terverifikasi
            </p>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            Bagikan Pengalaman Anda
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name" className="block text-white mb-2">
                Nama Anda (opsional)
              </Label>
              <Input
                id="name"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Contoh: Budi (kosongkan untuk 'Pelanggan')"
                maxLength={50}
                className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>

            <div>
              <Label className="block text-white mb-2">Penilaian Anda</Label>
              <div role="radiogroup" aria-label="Penilaian" className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-2xl transition-transform hover:scale-110 ${
                      rating >= star ? 'text-yellow-400' : 'text-gray-600'
                    }`}
                    aria-label={`Beri bintang ${star}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="comment" className="block text-white mb-2">
                Ulasan Anda
              </Label>
              <Textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Ceritakan pengalaman Anda dengan layanan kami (min. 20 karakter)"
                rows={4}
                required
                className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2.5 transition-all"
            >
              {submitting ? 'Mengirim...' : 'Kirim Ulasan'}
            </Button>
          </form>
        </motion.section>

        {/* List Reviews */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center py-12"
            >
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
            </motion.div>
          ) : verifiedReviews.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10"
            >
              <div className="text-5xl mb-4">💬</div>
              <p className="text-gray-400 text-lg mb-2">
                Belum ada ulasan
              </p>
              <p className="text-gray-500 text-sm">
                Jadilah yang pertama membagikan pengalaman Anda!
              </p>
            </motion.div>
          ) : (
            <motion.div key="list" layout className="space-y-5">
              {verifiedReviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                        {(review.user_name || 'P').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">
                          {review.user_name || 'Pelanggan'}
                        </p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              fill={i < review.rating ? 'currentColor' : 'none'}
                              className={i < review.rating ? 'text-yellow-400' : 'text-gray-600'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-200 mb-3 leading-relaxed">
                    {review.comment}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      ✓ Pelanggan Terverifikasi
                    </span>
                    <span>
                      {new Date(review.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}