// app/admin/settings/security/page.tsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Shield, Save } from 'lucide-react';
import { toast } from 'sonner';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

export default function SecuritySettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const router = useRouter();
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const isMountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      if (!supabaseRef.current) return;
      await supabaseRef.current.auth.signOut();
      router.replace('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const changePassword = async () => {
    if (!supabaseRef.current || !isMountedRef.current) return;

    if (newPassword !== confirmPassword) {
      toast.error('Password baru dan konfirmasi tidak cocok');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Password minimal 6 karakter');
      return;
    }

    try {
      setSaving(true);
      
      const { error } = await supabaseRef.current.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      if (isMountedRef.current) {
        toast.success('Password berhasil diubah! Silakan login ulang.');
        setTimeout(() => {
          handleLogout();
        }, 1500);
      }
    } catch (err: any) {
      if (isMountedRef.current) {
        console.error('Change password failed:', err);
        toast.error(err.message || 'Gagal mengubah password');
      }
    } finally {
      if (isMountedRef.current) {
        setSaving(false);
      }
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    const init = async () => {
      try {
        const supabase = createClient();
        supabaseRef.current = supabase;

        const { data, error } = await supabase.auth.getUser();

        if (!isMountedRef.current) return;

        if (error || !data?.user) {
          router.replace('/login');
          setLoading(false);
          return;
        }

        const user = data.user;
        const isAdminUser = user.email === ADMIN_EMAIL;

        if (!isAdminUser) {
          router.replace('/dashboard');
          setLoading(false);
          return;
        }

        setUser(user);
        setIsAdmin(true);
        setLoading(false);
      } catch (err) {
        if (isMountedRef.current) {
          console.error('Init failed:', err);
          router.replace('/login');
          setLoading(false);
        }
      }
    };

    init();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent"></div>
          <p className="text-muted-foreground">Memuat pengaturan keamanan...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto min-h-screen px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <Lock className="h-7 w-7 text-gray-600" />
            Keamanan Akun
          </h1>
          <p className="mt-1 text-muted-foreground">
            Kelola kata sandi dan keamanan akun admin
          </p>
        </div>
        <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
          <Shield className="h-4 w-4" />
          Keluar
        </Button>
      </div>

      {/* Form */}
      <Card className="glass-card max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Ubah Kata Sandi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Kata Sandi Saat Ini</Label>
            <Input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">Kata Sandi Baru</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Konfirmasi Kata Sandi Baru</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <Button 
            onClick={changePassword} 
            disabled={saving} 
            className="w-full gap-2 mt-4"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Mengubah...' : 'Ubah Kata Sandi'}
          </Button>
        </CardContent>
      </Card>

      {/* Glass Effect Styles */}
      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius);
        }
        @supports not (backdrop-filter: blur(12px)) {
          .glass-card {
            background: rgba(30, 30, 30, 0.7);
          }
        }
      `}</style>
    </div>
  );
}