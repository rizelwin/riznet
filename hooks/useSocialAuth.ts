'use client';

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { createClient } from "@/lib/supabase/client";
import { sanitizeErrorMessage } from "@/lib/utils/errors";

export type OAuthProvider = "google" | "facebook" | "apple" | "github";

export interface SocialAuthResult {
  success: boolean;
  provider: OAuthProvider;
  error?: string;
  user?: any;
}

export interface UseSocialAuthReturn {
  signInWithSocial: (provider: OAuthProvider) => Promise<SocialAuthResult>;
  loading: OAuthProvider | null;
  error: string | null;
  clearError: () => void;
  isNative: boolean;
  retryCount: number;
}

const OAUTH_TIMEOUT_MS = 30000;
const MAX_RETRY_ATTEMPTS = 3;

async function logOAuthEvent(
  supabase: ReturnType<typeof createClient>,
  provider: string,
  status: 'success' | 'failed',
  error?: string
) {
  try {
    const isNative = typeof Capacitor !== 'undefined' && Capacitor.isNativePlatform();
    
    await supabase.from('security_audit_log').insert({
      user_id: null,
      action: `oauth_${provider}_${status}`,
      ip_hash: 'client-side',
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
      status,
      severity: status === 'failed' ? 'warning' : 'info',
      metadata: {
        provider,
        timestamp: new Date().toISOString(),
        error: error || null,
        is_native: isNative,
      },
    });
  } catch (logErr) {
    console.error('[useSocialAuth] Audit log failed:', logErr);
  }
}

function clearStalePKCEData(supabaseUrl: string): void {
  try {
    const url = new URL(supabaseUrl);
    const projectRef = url.hostname.split('.')[0];
    
    const storageKeys = [
      `sb-${projectRef}-auth-token-storage`,
      `sb-${projectRef}-auth-token`,
      `sb-${projectRef}-auth-token-code-verifier`,
      `sb-${projectRef}-code-verifier`,
      'oauth_provider',
      'oauth_started_at',
      'oauth_redirect_to',
    ];
    
    storageKeys.forEach(key => {
      sessionStorage.removeItem(key);
      localStorage.removeItem(key);
    });
    
    if (typeof document !== 'undefined') {
      const cookieNames = [
        `sb-${projectRef}-auth-token-code-verifier`,
        `sb-${projectRef}-auth-token`,
        'riznet-auth-token-code-verifier',
        'riznet-auth-token',
        'riznet-auth-token-refresh',
      ];
      
      cookieNames.forEach(name => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${url.hostname};`;
      });
    }
  } catch (error) {
    console.warn('[useSocialAuth] Failed to clear PKCE data:', error);
  }
}

function isStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    sessionStorage.setItem(testKey, 'test');
    sessionStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function useSocialAuth(): UseSocialAuthReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [loading, setLoading] = useState<OAuthProvider | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const mountedRef = useRef(true);
  const processingRef = useRef(false);
  const retryCountRef = useRef(0);
  
  const finalRedirectTo = useMemo(() => {
    return searchParams.get('redirectTo') || '/dashboard';
  }, [searchParams]);

  const isNative = useMemo(() => {
    return typeof Capacitor !== 'undefined' && Capacitor.isNativePlatform();
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user && mountedRef.current) {
          router.replace(finalRedirectTo);
        }
      } catch (err) {
        console.error('[useSocialAuth] Error checking user:', err);
      }
    };
    checkUser();
  }, [router, supabase, finalRedirectTo]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const getCallbackUrl = useCallback((provider: OAuthProvider): string => {
    if (isNative) {
      return `riznet://auth/callback?provider=${provider}`;
    }
    
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    return `${baseUrl}/auth/callback?next=${encodeURIComponent(finalRedirectTo)}&provider=${provider}`;
  }, [isNative, finalRedirectTo]);

  const signInWithSocial = useCallback(
    async (provider: OAuthProvider): Promise<SocialAuthResult> => {
      if (loading !== null || processingRef.current) {
        return { 
          success: false, 
          provider, 
          error: 'Another login in progress' 
        };
      }

      if (retryCountRef.current >= MAX_RETRY_ATTEMPTS) {
        toast.error('Terlalu banyak percobaan', {
          description: 'Silakan tunggu beberapa saat sebelum mencoba lagi',
          duration: 5000,
        });
        return {
          success: false,
          provider,
          error: 'Max retry attempts reached',
        };
      }

      processingRef.current = true;
      setLoading(provider);
      setError(null);

      try {
        if (!isStorageAvailable()) {
          throw new Error('Browser storage is disabled. Please enable cookies and storage for this site.');
        }

        clearStalePKCEData(process.env.NEXT_PUBLIC_SUPABASE_URL || '');

        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error('timeout')), OAUTH_TIMEOUT_MS);
        });

        const callbackUrl = getCallbackUrl(provider);

        const authPromise = (async () => {
          const { data, error: oauthError } = await supabase.auth.signInWithOAuth({
            provider,
            options: {
              redirectTo: callbackUrl,
              skipBrowserRedirect: isNative,
              queryParams: {
                access_type: 'offline',
                prompt: 'consent',
              },
            },
          });

          if (oauthError) {
            throw oauthError;
          }

          if (isNative && data?.url) {
            await Browser.open({
              url: data.url,
              windowName: '_blank',
            });

            toast.info('Browser terbuka', {
              description: 'Selesaikan login di browser, lalu kembali ke aplikasi',
              duration: 5000,
            });
          } else {
            toast.info('Mengalihkan ke provider...', {
              description: 'Selesaikan login di halaman provider',
              duration: 3000,
            });
          }

          sessionStorage.setItem('oauth_provider', provider);
          sessionStorage.setItem('oauth_started_at', Date.now().toString());
          sessionStorage.setItem('oauth_redirect_to', finalRedirectTo);

          return data;
        })();

        await Promise.race([authPromise, timeoutPromise]);

        await logOAuthEvent(supabase, provider, 'success');

        retryCountRef.current = 0;
        setRetryCount(0);

        return { success: true, provider };
      } catch (err: any) {
        const errorMessage = sanitizeErrorMessage(err.message || `${provider} login failed`);

        if (mountedRef.current) {
          setError(errorMessage);
        }

        retryCountRef.current += 1;
        setRetryCount(retryCountRef.current);

        await logOAuthEvent(supabase, provider, 'failed', err.message);

        toast.error(`${provider} login gagal`, {
          description: errorMessage,
          duration: 5000,
          action: retryCountRef.current < MAX_RETRY_ATTEMPTS ? {
            label: 'Coba Lagi',
            onClick: () => signInWithSocial(provider),
          } : undefined,
        });

        return { success: false, provider, error: errorMessage };
      } finally {
        if (mountedRef.current && !error) {
          setTimeout(() => {
            if (mountedRef.current) {
              setLoading(null);
            }
          }, 1000);
        } else {
          setLoading(null);
        }
        
        processingRef.current = false;
      }
    },
    [loading, error, supabase, finalRedirectTo, isNative, getCallbackUrl]
  );

  return {
    signInWithSocial,
    loading,
    error,
    clearError,
    isNative,
    retryCount,
  };
}