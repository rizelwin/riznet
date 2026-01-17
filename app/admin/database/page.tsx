// app/admin/database/page.tsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { Shield, Database, Download, HardDrive } from 'lucide-react';
import { toast } from 'sonner';
import styles from '../admin.module.css';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

export default function AdminDatabasePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [backupLoading, setBackupLoading] = useState(false);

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
      toast.error('Gagal logout');
    }
  };

  const exportData = async (table: string) => {
    try {
      setBackupLoading(true);
      if (!supabaseRef.current) throw new Error('Supabase tidak tersedia');

      const supabase = supabaseRef.current;
      const { data, error } = await supabase.from(table).select('*');

      if (error) throw error;

      // Buat blob dan trigger download tanpa append ke DOM
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${table}_backup_${new Date().toISOString().split('T')[0]}.json`;

      // ✅ Aman: tidak perlu append ke body
      a.click();

      // Bersihkan URL setelah delay
      setTimeout(() => URL.revokeObjectURL(url), 100);

      toast.success(`Backup tabel "${table}" berhasil!`);
    } catch (err) {
      console.error('Export failed:', err);
      toast.error(`Gagal backup tabel "${table}"`);
    } finally {
      setBackupLoading(false);
    }
  };

  const exportAll = async () => {
    const tables = ['reviews', 'comments', 'services', 'profiles', 'activity_logs'];
    for (const table of tables) {
      await exportData(table);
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
      <div className={`${styles.container} flex items-center justify-center`}>
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-r-transparent mb-4"></div>
          <p className="text-gray-400">Memuat halaman database...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className={styles.content}>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-white">
            <Database className="h-7 w-7 text-red-500" />
            Backup Database
          </h1>
          <p className="text-gray-400 mt-1">
            Ekspor data penting sebagai file JSON
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-700 bg-gray-800/50 text-gray-200 hover:bg-gray-700/50 transition-colors text-sm"
        >
          <Shield className="h-4 w-4" />
          Keluar
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { table: 'reviews', label: 'Ulasan', color: 'text-blue-400' },
          { table: 'comments', label: 'Komentar', color: 'text-purple-400' },
          { table: 'services', label: 'Layanan', color: 'text-green-400' },
          { table: 'profiles', label: 'Pengguna', color: 'text-yellow-400' },
          { table: 'activity_logs', label: 'Aktivitas', color: 'text-orange-400' },
        ].map((item) => (
          <div key={item.table} className={styles.glassCard}>
            <HardDrive className={`h-10 w-10 ${item.color} mx-auto mb-3`} />
            <h3 className="text-lg font-semibold text-white mb-2">{item.label}</h3>
            <button
              onClick={() => exportData(item.table)}
              disabled={backupLoading}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm rounded-md transition-colors"
            >
              <Download className="h-4 w-4" />
              Backup
            </button>
          </div>
        ))}

        {/* Backup Semua */}
        <div className={styles.glassCard}>
          <Database className="h-10 w-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-white mb-2">Semua Data</h3>
          <button
            onClick={exportAll}
            disabled={backupLoading}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm rounded-md transition-colors"
          >
            <Download className="h-4 w-4" />
            Backup Semua
          </button>
        </div>
      </div>

      <div className="mt-8 text-sm text-gray-500 text-center">
        <p>File backup disimpan sebagai JSON dan dapat diimpor kembali jika diperlukan.</p>
      </div>
    </div>
  );
}