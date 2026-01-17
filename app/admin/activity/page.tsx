"use client";

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Activity, RotateCcw } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

export default function AdminActivityPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);

  const router = useRouter();
  const supabaseRef = useRef<any>(null);

  const handleLogout = async () => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      await supabase.auth.signOut();
      router.replace('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const loadActivityLogs = async () => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      const {  data, error } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setLogs(data || []);
    } catch (err) {
      console.error('Failed to load logs:', err);
    }
  };

  const clearLogs = async () => {
    if (!confirm('Hapus semua log aktivitas? Tindakan ini tidak bisa dikembalikan.')) return;
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      const { error } = await supabase.from('activity_logs').delete();
      if (error) throw error;
      setLogs([]);
    } catch (err) {
      console.error('Clear logs failed:', err);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const init = async () => {
      try {
        const supabase = createClient();
        supabaseRef.current = supabase;

        const { data, error } = await supabase.auth.getUser();

        if (!isMounted) return;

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
        await loadActivityLogs();
        setLoading(false);
      } catch (err) {
        console.error('Init failed:', err);
        if (isMounted) {
          router.replace('/login');
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent mb-4"></div>
          <p className="text-muted-foreground">Memuat log aktivitas...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Activity className="h-7 w-7 text-orange-600" />
            Log Aktivitas
          </h1>
          <p className="text-muted-foreground mt-1">
            Riwayat aksi sistem & admin (terbaru di atas)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={clearLogs} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Kosongkan
          </Button>
          <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
            <Shield className="h-4 w-4" />
            Keluar
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {logs.length === 0 ? (
          <Card className="glass-card text-center py-12">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Belum ada aktivitas tercatat</p>
          </Card>
        ) : (
          logs.map((log) => (
            <Card key={log.id} className="glass-card p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{log.action}</p>
                  <p className="text-sm text-muted-foreground mt-1">{log.description}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {format(new Date(log.created_at), 'dd MMM yyyy HH:mm', { locale: id })}
                </span>
              </div>
              {log.user_email && (
                <p className="text-xs text-muted-foreground mt-2">oleh: {log.user_email}</p>
              )}
            </Card>
          ))
        )}
      </div>

      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius);
        }
      `}</style>
    </div>
  );
}