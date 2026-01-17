// app/admin/reviews/create/page.tsx
'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import styles from '../../admin.module.css';

export default function CreateReviewPage() {
  const [formData, setFormData] = useState({
    author: '',
    rating: '5',
    content: '',
    service_id: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.author.trim() || !formData.content.trim()) {
      toast.error('Nama dan isi ulasan wajib diisi.');
      return;
    }

    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'admin_create_review',
          payload: {
            ...formData,
            rating: parseInt(formData.rating),
            is_verified: true,
            user_email: 'admin@riznet-official.vercel.app',
            page_path: '/reviews',
          },
        }),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || 'Gagal membuat ulasan');
      }

      toast.success('Ulasan berhasil dibuat!');
      setFormData({ author: '', rating: '5', content: '', service_id: '' });
    } catch (err: any) {
      toast.error(err.message || 'Terjadi kesalahan');
    }
  };

  return (
    <div className={styles.adminPageContent}>
      <div className={styles.animatedSection}>
        <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white">Buat Ulasan Baru</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="Nama Pelanggan"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                required
              />
              <div>
                <label className="text-sm font-medium text-white block mb-1">Rating</label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  className="w-full p-2 bg-white/10 border border-white/30 rounded text-white"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <option key={star} value={star}>{star} Bintang</option>
                  ))}
                </select>
              </div>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Isi ulasan (minimal 20 karakter)"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                rows={4}
                required
              />
              <Input
                value={formData.service_id}
                onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                placeholder="ID Layanan (opsional)"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
              >
                Buat Ulasan
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}