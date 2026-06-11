// app/signup/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        router.replace('/post-login');
      } else {
        setChecking(false);
        setTimeout(() => {
          const currentUrl = window.location.href;
          const redirectUrl = encodeURIComponent(currentUrl);
          window.location.href = `https://auth-riznet.vercel.app/auth/register?redirect=${redirectUrl}`;
        }, 1000);
      }
    };
    
    checkSession();
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"/>
          <p className="text-gray-400">Memeriksa sesi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="text-center space-y-4">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"/>
        <p className="text-gray-400">Mengalihkan ke halaman pendaftaran...</p>
        <p className="text-xs text-gray-600">
          Jika tidak diarahkan otomatis,{' '}
          <a 
            href={`https://auth-riznet.vercel.app/auth/register?redirect=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : 'https://riznetofficial.com')}`}
            className="text-cyan-400 hover:underline"
          >
            klik di sini
          </a>
        </p>
      </div>
    </div>
  );
}