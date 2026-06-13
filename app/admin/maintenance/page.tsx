// app/admin/maintenance/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { notifyMaintenanceClient } from '@/lib/notifications-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MaintenancePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  const handleScheduleMaintenance = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ PAKAI CLIENT VERSION
      const result = await notifyMaintenanceClient(title, message, time);
      
      if (result.success) {
        toast.success('Notifikasi maintenance berhasil dikirim ke semua user!');
        setTitle('');
        setMessage('');
        setTime('');
        setTimeout(() => {
          router.push('/admin/maintenance');
        }, 1500);
      } else {
        toast.error('Gagal mengirim notifikasi: ' + result.error);
      }
    } catch (error: any) {
      toast.error('Terjadi kesalahan: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Jadwalkan Maintenance</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleScheduleMaintenance} className="space-y-4">
            <div>
              <Label>Judul Maintenance</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="System Maintenance"
                required
                disabled={loading}
              />
            </div>

            <div>
              <Label>Pesan</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Kami akan melakukan maintenance untuk peningkatan performa..."
                required
                disabled={loading}
              />
            </div>

            <div>
              <Label>Waktu (Opsional)</Label>
              <Input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="12 Juni 2026, 22:00 - 23:00 WIB"
                disabled={loading}
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Mengirim...' : 'Kirim Notifikasi'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}