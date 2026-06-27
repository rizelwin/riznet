import { useEffect } from 'react';
import { App as CapApp, URLOpenListenerEvent } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export function useDeepLinkAuth() {
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const handleUrlOpen = async (event: URLOpenListenerEvent) => {
      const { url } = event;
      
      if (url.startsWith('riznet://auth-callback')) {
        const urlObj = new URL(url);
        const accessToken = urlObj.searchParams.get('access_token');
        const refreshToken = urlObj.searchParams.get('refresh_token');

        if (accessToken && refreshToken) {
          try {
            const { error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });

            if (error) {
              console.error('Gagal set session:', error);
              router.push('/login?error=session_failed');
            } else {
              console.log('✅ Berhasil login via deep link!');
              router.push('/dashboard');
            }
          } catch (err) {
            console.error('Deep link error:', err);
            router.push('/login?error=auth_error');
          }
        }
      }
    };

    CapApp.addListener('appUrlOpen', handleUrlOpen);

    return () => {
      CapApp.removeAllListeners();
    };
  }, [router, supabase]);
}