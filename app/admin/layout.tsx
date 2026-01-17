// app/admin/layout.tsx
'use client';

import { ReactNode, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { LogOut, Shield } from 'lucide-react';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const verifyAdmin = async () => {
      if (typeof window === 'undefined') return;

      const supabase = createClient();
      supabaseRef.current = supabase;

      const { data, error } = await supabase.auth.getUser();

      if (!isMountedRef.current) return;

      if (error || !data?.user || data.user.email !== ADMIN_EMAIL) {
        router.replace('/login');
        return;
      }
    };

    verifyAdmin();
  }, [router]);

  const handleLogout = useCallback(async () => {
    try {
      if (!supabaseRef.current) return;
      await supabaseRef.current.auth.signOut();
      if (isMountedRef.current) {
        router.replace('/');
      }
    } catch (err) {
      console.error('Logout gagal:', err);
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <main className="flex-1 p-6 pt-24 md:pt-8">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
              <Shield className="h-6 w-6 text-indigo-400"/>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Panel Administrator</h1>
              <p className="mt-1 text-sm text-gray-400">
                Selamat datang, <strong>Administrator</strong>. Kelola bisnis servis Anda di sini.
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-gray-700/50 bg-gray-800/30 px-4 py-2 text-sm font-medium text-gray-200 backdrop-blur-sm transition-all hover:bg-gray-700/40"
          >
            <LogOut className="h-4 w-4"/>
            Keluar
          </button>
        </header>

        {children}
      </main>
    </div>
  );
}