// app/post-login/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Store, Globe } from 'lucide-react';

export default function PostLoginPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-r-transparent" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  const isAdmin = user.email === 'rizelwinhaner@gmail.com' || 
                  user.user_metadata?.role === 'admin';

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
      <div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h1 className="mb-2 text-center text-2xl font-bold text-white">
          Selamat Datang! 👋
        </h1>
        <p className="mb-8 text-center text-gray-400">
          Pilih tujuan Anda:
        </p>

        <div className="space-y-4">
          {isAdmin && (
            <Button
              onClick={() => router.push('/admin/dashboard')}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-6 text-lg"
            >
              <Store className="mr-2 h-5 w-5"/>
              Admin Dashboard
            </Button>
          )}

          <Button
            variant="outline"
            onClick={() => router.push('/')}
            className="w-full border-white/20 py-6 text-lg text-white hover:bg-white/10"
          >
            <Globe className="mr-2 h-5 w-5"/>
            Web Utama
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Logged in as: {user.email}
        </p>
      </div>
    </div>
  );
}