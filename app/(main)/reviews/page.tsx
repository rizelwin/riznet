// app/(main)/reviews/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './reviews.module.css';

type Review = {
  id: string;
  rating: number;
  comment: string;
  user_email?: string;
  is_verified: boolean;
  created_at: string;
  page_path?: string;
};

const generateReviewStructuredData = (reviews: Review[]) => {
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '4.9';

  return {
    '@context': 'https://schema.org',
    '@type': 'ElectronicsStore',
    name: 'CV Rizelwinhaner Teknologi',
    image: 'https://riznet-official.vercel.app/assets/logo.png',
    url: 'https://riznet-official.vercel.app',
    telephone: '+6282257660240',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Melati No.10',
      addressLocality: 'Jakarta Pusat',
      addressRegion: 'DKI Jakarta',
      postalCode: '10110',
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.1823,
      longitude: 106.8423,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    priceRange: 'Rp50.000 – Rp1.000.000',
    servesCuisine: 'Electronic Repair Services',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: reviews.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating.toString(),
        bestRating: '5',
        worstRating: '1',
      },
      author: { '@type': 'Person', name: 'Verified Customer' },
      reviewBody: r.comment,
      datePublished: new Date(r.created_at).toISOString().split('T')[0],
    })),
    description:
      'Professional repair services for mobile phones, laptops, and PCs in Jakarta with 2-month warranty and 24-hour consultation.',
  };
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const { toast } = useToast();

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      setIsLoggedIn(!!user);
    };
    checkAuth();
  }, []);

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
      setRating(5);
      toast({
        title: 'Terima kasih!',
        description: 'Ulasan Anda telah dikirim.',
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
    : '4.9';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateReviewStructuredData(reviews)),
        }}
      />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Ulasan Pelanggan</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dipercaya oleh ratusan pelanggan di Jakarta. Setiap ulasan diverifikasi.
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
            <p className="text-sm text-gray-500 mt-2">
              Berdasarkan {reviews.length} ulasan terverifikasi
            </p>
          </div>
        </motion.div>

        {isLoggedIn ? (
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Bagikan Pengalaman Anda</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="Apa yang Anda sukai dari layanan kami? (min. 20 karakter)"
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
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center"
          >
            <p className="text-white mb-4">
              🔐 Masuk dengan Google untuk memberikan ulasan terverifikasi.
            </p>
            <Button
              onClick={() => {
                const supabase = createClient();
                supabase.auth.signInWithOAuth({ provider: 'google' });
              }}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Masuk dengan Google
            </Button>
          </motion.div>
        )}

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
          ) : reviews.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10"
            >
              <p className="text-gray-400">Belum ada ulasan.</p>
            </motion.div>
          ) : (
            <motion.div key="list" layout className="space-y-5">
              {reviews
                .filter((r) => r.is_verified)
                .map((review) => (
                  <motion.div
                    key={review.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
                  >
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          fill={i < review.rating ? 'currentColor' : 'none'}
                          className={i < review.rating ? 'text-yellow-400' : 'text-gray-600'}
                        />
                      ))}
                    </div>
                    <p className="text-gray-200 mb-3 leading-relaxed">{review.comment}</p>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Pelanggan Terverifikasi</span>
                      <span>{new Date(review.created_at).toLocaleDateString('id-ID')}</span>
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