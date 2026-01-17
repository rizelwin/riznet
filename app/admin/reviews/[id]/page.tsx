// app/admin/reviews/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import styles from '../../admin.module.css';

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

export default function ReviewDetailPage() {
  const params = useParams();
  const router = useRouter();
  const reviewId = params.id as string;
  const [review, setReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const mockReview: Review = {
      id: reviewId,
      service_id: 'SRV-001',
      rating: 4,
      comment: 'Pelayanan cepat, tapi harga sedikit mahal untuk ganti baterai iPhone.',
      device_type: 'iPhone 13',
      user_email: 'siti@example.com',
      is_verified: false,
      created_at: '2026-01-15T09:30:00Z',
    };
    setTimeout(() => {
      setReview(mockReview);
      setLoading(false);
    }, 500);
  }, [reviewId]);

  const handleVerify = async () => {
    setVerifying(true);
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'admin_update_review',
          payload: { id: reviewId, update: { is_verified: true } },
        }),
      });

      if (!res.ok) throw new Error('Gagal memverifikasi');

      setReview((prev) => (prev ? { ...prev, is_verified: true } : null));
      toast.success('Ulasan telah diverifikasi dan dipublikasikan.');
    } catch (err: any) {
      toast.error(err.message || 'Gagal verifikasi');
    } finally {
      setVerifying(false);
    }
  };

  const handleReject = async () => {
    if (!confirm('Yakin ingin menghapus ulasan ini? Tindakan tidak bisa dikembalikan.')) return;

    setDeleting(true);
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'admin_delete_review',
          payload: { id: reviewId },
        }),
      });

      if (!res.ok) throw new Error('Gagal menghapus');

      toast.success('Ulasan berhasil dihapus.');
      router.push('/admin/reviews');
    } catch (err: any) {
      toast.error(err.message || 'Gagal menghapus');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className={`${styles.adminPageContent} flex items-center justify-center min-h-[50vh]`}>
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500"/>
      </div>
    );
  }

  if (!review) {
    return (
      <div className={styles.adminPageContent}>
        <Card className="bg-white/5 border-white/10">
          <CardContent className="py-8 text-center text-gray-400">Ulasan tidak ditemukan.</CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.adminPageContent}>
      <div className={styles.animatedSection}>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="sm" asChild className="h-auto px-0 text-gray-400 hover:text-white">
            <Link href="/admin/reviews">
              <ArrowLeft className="mr-2 h-4 w-4"/>
              Kembali ke Daftar
            </Link>
          </Button>
          <h1 className={styles.pageTitle}>Detail Ulasan</h1>
        </div>

        <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-white text-lg">Layanan: {review.service_id}</CardTitle>
                <p className="text-gray-400 mt-1">
                  {review.user_email || 'Pelanggan Anonim'} •{' '}
                  {new Date(review.created_at).toLocaleDateString('id-ID')}
                </p>
                <p className="text-gray-400 mt-1">Perangkat: {review.device_type}</p>
              </div>
              {review.is_verified ? (
                <Badge className="bg-green-500/20 text-green-400">Terverifikasi</Badge>
              ) : (
                <Badge className="bg-yellow-500/20 text-yellow-400">Menunggu Verifikasi</Badge>
              )}
            </div>

            <div className="flex mt-3">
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
              <div className="flex gap-3 mt-5">
                <Button
                  onClick={handleVerify}
                  disabled={verifying}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  {verifying ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : <CheckCircle className="h-4 w-4 mr-1"/>}
                  Verifikasi & Publikasikan
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReject}
                  disabled={deleting}
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  {deleting ? <Loader2 className="h-4 w-4 animate-spin mr-1"/> : <XCircle className="h-4 w-4 mr-1"/>}
                  Hapus
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}