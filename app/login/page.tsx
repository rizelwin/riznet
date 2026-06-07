// app/login/page.tsx
'use client';

import { useEffect } from 'react';

export default function LoginPage() {
  useEffect(() => {
    const currentUrl = typeof window !== 'undefined' 
      ? window.location.href 
      : 'https://riznetofficial.com';
      
    const redirectUrl = encodeURIComponent(currentUrl);
    window.location.href = `https://auth-riznet.vercel.app/auth/login?redirect=${redirectUrl}`;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="text-center space-y-4">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-400">Mengalihkan ke halaman login...</p>
        <p className="text-xs text-gray-600">
          Jika tidak diarahkan otomatis,{' '}
          <a 
            href={`https://auth-riznet.vercel.app/auth/login?redirect=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : 'https://riznetofficial.com')}`}
            className="text-emerald-400 hover:underline"
          >
            klik di sini
          </a>
        </p>
      </div>
    </div>
  );
}