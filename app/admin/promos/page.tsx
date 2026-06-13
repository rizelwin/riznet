'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { notifyPromoClient } from '@/lib/notifications-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/client';

export default function CreatePromoPage() {
  const router = useRouter();
  const supabase = createClient();
  
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);

  const createPromo = async (data: {
    title: string;
    message: string;
    link: string;
    start_date: string;
    end_date: string;
  }) => {
    const { data: promo, error } = await supabase
      .from('promos')
      .insert({
        title: data.title,
        message: data.message,
        link: data.link,
        start_date: data.start_date,
        end_date: data.end_date,
        is_active: true,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating promo:', error);
      return null;
    }

    return promo;
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        toast.error('Tanggal mulai tidak boleh lebih besar dari tanggal berakhir');
        setLoading(false);
        return;
      }

      const promo = await createPromo({
        title,
        message,
        link,
        start_date: startDate,
        end_date: endDate,
      });

      if (promo) {
        const result = await notifyPromoClient(
          promo.title,
          promo.message,
          promo.link
        );

        if (result.success) {
          toast.success('Promo berhasil dibuat dan notifikasi dikirim ke semua user!');
        } else {
          toast.success('Promo berhasil dibuat!');
          toast.warning('Gagal mengirim notifikasi: ' + result.error);
        }

        setTitle('');
        setMessage('');
        setLink('');
        setStartDate('');
        setEndDate('');

        setTimeout(() => {
          router.push('/admin/promos');
        }, 1500);
      } else {
        toast.error('Gagal membuat promo. Silakan coba lagi.');
      }
    } catch (error: any) {
      console.error('Error in handleCreatePromo:', error);
      toast.error('Terjadi kesalahan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Buat Promo Baru</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreatePromo} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Judul Promo</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Diskon Spesial 50%!"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Pesan Promo</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Dapatkan diskon 50% untuk semua layanan servis HP dan laptop..."
                required
                disabled={loading}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Link Tujuan</Label>
              <Input
                id="link"
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="/services atau https://example.com/promo"
                required
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                URL yang akan dibuka saat user klik notifikasi
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Tanggal Mulai</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">Tanggal Berakhir</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
              >
                {loading ? 'Membuat...' : '🎉 Buat Promo & Kirim Notifikasi'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/admin/promos')}
                disabled={loading}
              >
                Batal
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}