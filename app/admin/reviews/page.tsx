// app/admin/reviews/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import styles from '../admin.module.css';

interface Review {
  id: string;
  service_id: string;
  rating: number;
  comment: string;
  device_type: string;
  user_email: string | null;
  is_verified: boolean;
  created_at: string;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const res = await fetch('/api/interactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'admin_list_reviews' }),
        });

        if (!res.ok) throw new Error('Gagal memuat ulasan');

        const { data } = await res.json();
        setReviews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error loading reviews:', error);
        toast.error('Gagal memuat ulasan.');
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  const handleVerify = async (reviewId: string) => {
    setVerifying(reviewId);
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'admin_update_review',
          payload: { id: reviewId, update: { is_verified: true } },
        }),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || 'Verifikasi gagal');
      }

      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, is_verified: true } : r))
      );
      toast.success('Ulasan telah diverifikasi!');
    } catch (err: any) {
      toast.error(err.message || 'Gagal verifikasi');
    } finally {
      setVerifying(null);
    }
  };

  const handleReject = async (reviewId: string) => {
    if (!confirm('Yakin ingin menghapus ulasan ini? Tindakan tidak bisa dikembalikan.')) return;

    setDeleting(reviewId);
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'admin_update_review',
          payload: { id: reviewId, update: { is_deleted: true } },
        }),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || 'Penghapusan gagal');
      }

      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      toast.success('Ulasan dihapus.');
    } catch (err: any) {
      toast.error(err.message || 'Gagal menghapus');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className={`${styles.adminPageContent} flex items-center justify-center min-h-[50vh]`}>
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500"/>
      </div>
    );
  }

  return (
    <div className={styles.adminPageContent}>
      <div className={styles.animatedSection}>
        <div className="flex items-center gap-4 mb-6">
          <Link href="/admin" className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="h-5 w-5"/>
          </Link>
          <div>
            <h1 className={styles.pageTitle}>Manajemen Ulasan</h1>
            <p className="text-gray-400">Verifikasi atau hapus ulasan pelanggan</p>
          </div>
        </div>

        {reviews.length === 0 ? (
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardContent className="py-8 text-center text-gray-400">
              Belum ada ulasan.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-white text-lg">
                        {review.service_id || 'Layanan Umum'}
                      </CardTitle>
                      <p className="text-gray-400 mt-1">
                        {review.user_email || 'Pelanggan Anonim'} •{' '}
                        {new Date(review.created_at).toLocaleDateString('id-ID')}
                      </p>
                      <p className="text-gray-400 mt-1">Perangkat: {review.device_type}</p>
                    </div>
                    {review.is_verified ? (
                      <Badge className="bg-green-500/20 text-green-400">Terverifikasi</Badge>
                    ) : (
                      <Badge className="bg-yellow-500/20 text-yellow-400">Menunggu</Badge>
                    )}
                  </div>

                  <div className="flex mt-2">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={i < review.rating ? 'text-yellow-400' : 'text-gray-600'}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-200 whitespace-pre-wrap bg-black/20 p-3 rounded-lg">
                    {review.comment}
                  </p>

                  {!review.is_verified && (
                    <div className="flex gap-3 mt-4">
                      <Button
                        size="sm"
                        onClick={() => handleVerify(review.id)}
                        disabled={verifying === review.id}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        {verifying === review.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1"/>
                        ) : (
                          <CheckCircle className="h-4 w-4 mr-1"/>
                        )}
                        Verifikasi
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(review.id)}
                        disabled={deleting === review.id}
                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                      >
                        {deleting === review.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1"/>
                        ) : (
                          <XCircle className="h-4 w-4 mr-1"/>
                        )}
                        Hapus
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}