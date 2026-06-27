"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { Capacitor } from '@capacitor/core';

export default function MobileCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Memproses autentikasi...');
  const [deepLink, setDeepLink] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const hash = window.location.hash.substring(1);
        const hashParams = new URLSearchParams(hash);
        
        const code = searchParams.get('code') || hashParams.get('code');
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');
        const error = searchParams.get('error') || hashParams.get('error');
        const errorDescription = searchParams.get('error_description') || hashParams.get('error_description');
        const isNative = searchParams.get('native') === 'true' || Capacitor.isNativePlatform();

        if (error) {
          setStatus('error');
          setMessage(errorDescription || error);
          return;
        }

        if (code) {
          const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          
          if (exchangeError) {
            setStatus('error');
            setMessage(exchangeError.message);
            return;
          }

          if (isNative && data.session) {
            const appUrl = `riznet://auth-callback?access_token=${data.session.access_token}&refresh_token=${data.session.refresh_token}`;
            setDeepLink(appUrl);
            setStatus('success');
            setMessage('Login berhasil! Mengembalikan ke aplikasi...');
            
            setTimeout(() => {
              window.location.href = appUrl;
            }, 1000);
          } else {
            setStatus('success');
            setMessage('Login berhasil! Mengalihkan ke dashboard...');
            setTimeout(() => {
              router.push('/dashboard');
            }, 1000);
          }
          return;
        }

        if (accessToken && refreshToken) {
          if (isNative) {
            const appUrl = `riznet://auth-callback?access_token=${accessToken}&refresh_token=${refreshToken}`;
            setDeepLink(appUrl);
            setStatus('success');
            setMessage('Login berhasil! Mengembalikan ke aplikasi...');
            
            setTimeout(() => {
              window.location.href = appUrl;
            }, 1000);
          } else {
            const { error: sessionError } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });

            if (sessionError) {
              setStatus('error');
              setMessage(sessionError.message);
              return;
            }

            setStatus('success');
            setMessage('Login berhasil! Mengalihkan ke dashboard...');
            setTimeout(() => {
              router.push('/dashboard');
            }, 1000);
          }
          return;
        }

        setStatus('error');
        setMessage('Token atau kode tidak ditemukan.');
        
      } catch (err: any) {
        setStatus('error');
        setMessage(err.message || 'Terjadi kesalahan');
      }
    };

    handleCallback();
  }, [searchParams, router, supabase]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 mx-auto text-teal-500 animate-spin mb-4" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Memproses Login...
            </h2>
            <p className="text-gray-600 dark:text-gray-300">{message}</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <CheckCircle2 className="w-16 h-16 mx-auto text-green-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Login Berhasil!
            </h2>
            <p className="text-gray-600 dark:text-gray-300">{message}</p>
            {deepLink && (
              <p className="text-sm text-gray-500 mt-4">
                Jika aplikasi tidak terbuka otomatis,{' '}
                <a href={deepLink} className="text-teal-600 dark:text-teal-400 underline font-medium">
                  klik di sini
                </a>
              </p>
            )}
          </>
        )}
        
        {status === 'error' && (
          <>
            <XCircle className="w-16 h-16 mx-auto text-red-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Login Gagal
            </h2>
            <p className="text-gray-600 dark:text-gray-300">{message}</p>
            <button
              onClick={() => router.push('/login')}
              className="mt-6 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Kembali ke Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}