'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { notifySystemAnnouncementClient } from '@/lib/notifications-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CreateAnnouncementPage() {
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await notifySystemAnnouncementClient(
        title,
        message,
        link || undefined
      );

      if (result.success) {
        toast.success('Pengumuman berhasil dikirim ke semua user!');
        
        setTitle('');
        setMessage('');
        setLink('');

        setTimeout(() => {
          router.push('/admin/announcements');
        }, 1500);
      } else {
        toast.error('Gagal mengirim pengumuman: ' + result.error);
      }
    } catch (error: any) {
      console.error('Error in handleCreateAnnouncement:', error);
      toast.error('Terjadi kesalahan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">📢 Buat Pengumuman Sistem</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateAnnouncement} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Judul Pengumuman</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Pengumuman Penting"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Pesan Pengumuman</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pengumuman penting untuk semua user..."
                required
                disabled={loading}
                rows={6}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Link Tambahan (Opsional)</Label>
              <Input
                id="link"
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="/info-penting atau https://example.com/announcement"
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                Kosongkan jika tidak ada link
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
              >
                {loading ? 'Mengirim...' : '📢 Kirim Pengumuman'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/admin/announcements')}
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