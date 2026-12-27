// hooks/useDeepLinkAuth.ts
import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import type { PluginListenerHandle } from '@capacitor/core';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';

const DEEP_LINK_TIMEOUT_MS = 15000;
const MAX_RETRY_ATTEMPTS = 2;
const RETRY_DELAY_MS = 1000;
const AUDIT_URL_MAX_LENGTH = 100;

const VALID_DEEP_LINK_PATTERNS = [
  /^riznet:\/\/auth\/welcome/,
  /^https:\/\/riznetofficial\.com\/dashboard/,
  /^https:\/\/riznet-official\.vercel\.app\/dashboard/,
];

interface DeepLinkState {
  isProcessing: boolean;
  hasProcessed: boolean;
  lastProcessedUrl: string | null;
  retryCount: number;
  error: string | null;
}

interface DeepLinkResult {
  isProcessing: boolean;
  hasProcessed: boolean;
  lastProcessedUrl: string | null;
  error: string | null;
  clearError: () => void;
}

function isValidDeepLink(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  return VALID_DEEP_LINK_PATTERNS.some(pattern => pattern.test(url));
}

function extractCodeFromUrl(url: string): string | null {
  try {
    const normalizedUrl = url.replace(/^riznet:\/\//, 'https://riznet.app/');
    const urlObj = new URL(normalizedUrl);
    const code = urlObj.searchParams.get('code');

    if (!code) return null;

    if (code.length < 20 || code.length > 500) {
      console.warn('[DeepLink] Invalid code length:', code.length);
      return null;
    }

    if (!/^[A-Za-z0-9_-]+$/.test(code)) {
      console.warn('[DeepLink] Code contains invalid characters');
      return null;
    }

    return code;
  } catch (err) {
    console.error('[DeepLink] URL parsing error:', err);
    return null;
  }
}

function sanitizeErrorMessage(message: string): string {
  if (!message) return 'Unknown error';

  const errorMap: Record<string, string> = {
    'timeout': 'Koneksi timeout. Silakan coba lagi.',
    'network': 'Koneksi bermasalah. Periksa internet Anda.',
    'invalid_grant': 'Sesi tidak valid. Silakan login ulang.',
    'expired': 'Sesi sudah kedaluwarsa. Silakan login ulang.',
    'PKCE': 'Verifikasi keamanan gagal. Silakan coba lagi.',
  };

  const lowerMessage = message.toLowerCase();
  for (const [key, friendlyMessage] of Object.entries(errorMap)) {
    if (lowerMessage.includes(key.toLowerCase())) {
      return friendlyMessage;
    }
  }

  return 'Login gagal. Silakan coba lagi.';
}

function getUserAgent(): string {
  if (typeof navigator === 'undefined') return 'unknown';
  return navigator.userAgent || 'unknown';
}

export function useDeepLinkAuth(): DeepLinkResult {
  const router = useRouter();
  const supabase = createClient();

  const mountedRef = useRef(true);
  const processingRef = useRef(false);
  const processedUrlsRef = useRef<Set<string>>(new Set());
  const retryCountRef = useRef(0);
  const currentRetryUrlRef = useRef<string | null>(null);

  const appUrlOpenListenerRef = useRef<PluginListenerHandle | null>(null);
  const browserFinishedListenerRef = useRef<PluginListenerHandle | null>(null);
  const listenersRegisteredRef = useRef(false);

  const [state, setState] = useState<DeepLinkState>({
    isProcessing: false,
    hasProcessed: false,
    lastProcessedUrl: null,
    retryCount: 0,
    error: null,
  });

  const safeSetState = useCallback((updater: (prev: DeepLinkState) => DeepLinkState) => {
    if (!mountedRef.current) return;
    setState(updater);
  }, []);

  const logDeepLinkEvent = useCallback(async (
    action: string,
    url: string,
    error: string | null
  ) => {
    try {
      await supabase.from('security_audit_log').insert({
        user_id: null,
        action,
        ip_hash: 'client-side',
        user_agent: getUserAgent(),
        status: error ? 'failed' : 'success',
        severity: error ? 'warning' : 'info',
        metadata: {
          url: url.substring(0, AUDIT_URL_MAX_LENGTH),
          error: error || null,
          platform: 'mobile',
          timestamp: new Date().toISOString(),
        },
      });
    } catch (logErr) {
      console.error('[DeepLink] Audit log failed:', logErr);
    }
  }, [supabase]);

  const handleDeepLink = useCallback(async (eventUrl: string): Promise<boolean> => {
    if (processedUrlsRef.current.has(eventUrl)) {
      console.log('[DeepLink] URL already processed, skipping');
      return false;
    }

    if (!isValidDeepLink(eventUrl)) {
      console.warn('[DeepLink] Invalid deep link URL:', eventUrl);
      return false;
    }

    if (processingRef.current) {
      console.log('[DeepLink] Already processing, queueing...');
      return false;
    }

    processingRef.current = true;
    processedUrlsRef.current.add(eventUrl);
    safeSetState(prev => ({
      ...prev,
      isProcessing: true,
      lastProcessedUrl: eventUrl,
      error: null,
    }));

    try {
      const code = extractCodeFromUrl(eventUrl);

      if (code) {
        console.log('[DeepLink] Exchanging PKCE code for session...');

        const exchangePromise = supabase.auth.exchangeCodeForSession(code);
        const timeoutPromise = new Promise<never>((_, reject) => {
          setTimeout(
            () => reject(new Error('timeout')),
            DEEP_LINK_TIMEOUT_MS
          );
        });

        const { data, error } = await Promise.race([
          exchangePromise,
          timeoutPromise,
        ]) as { data: { session: any } | null; error: any };

        if (error) {
          console.error('[DeepLink] Code exchange error:', error);
          await logDeepLinkEvent('deep_link_failed', eventUrl, error.message);
          throw error;
        }

        if (data?.session) {
          console.log('[DeepLink] ✅ Session established successfully');
          await logDeepLinkEvent('deep_link_success', eventUrl, null);

          if (mountedRef.current) {
            toast.success('Login berhasil!');
            safeSetState(prev => ({ ...prev, hasProcessed: true }));
            router.replace('/dashboard');
          }
          return true;
        }

        throw new Error('No session returned from code exchange');
      } else {
        console.log('[DeepLink] No code in URL, checking existing session...');
        
        const { data: { session } } = await supabase.auth.getSession();

        if (session) {
          console.log('[DeepLink] ✅ Existing session found');
          await logDeepLinkEvent('deep_link_session_found', eventUrl, null);

          if (mountedRef.current) {
            toast.success('Login berhasil!');
            safeSetState(prev => ({ ...prev, hasProcessed: true }));
            router.replace('/dashboard');
          }
          return true;
        }

        console.warn('[DeepLink] No code and no existing session');
        return false;
      }
    } catch (err: any) {
      console.error('[DeepLink] Processing error:', err);

      const rawErrorMessage = err?.message || 'Unknown error';
      const friendlyErrorMessage = sanitizeErrorMessage(rawErrorMessage);

      if (
        retryCountRef.current < MAX_RETRY_ATTEMPTS &&
        rawErrorMessage !== 'timeout'
      ) {
        console.log(
          `[DeepLink] Retrying... (${retryCountRef.current + 1}/${MAX_RETRY_ATTEMPTS})`
        );
        retryCountRef.current += 1;
        currentRetryUrlRef.current = eventUrl;

        processedUrlsRef.current.delete(eventUrl);

        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));

        processingRef.current = false;
        return handleDeepLink(eventUrl);
      }

      if (mountedRef.current) {
        safeSetState(prev => ({ ...prev, error: friendlyErrorMessage }));

        toast.error('Login gagal', {
          description: friendlyErrorMessage,
          duration: 5000,
        });

        router.replace('/login?error=auth_failed');
      }

      await logDeepLinkEvent('deep_link_final_failure', eventUrl, rawErrorMessage);
      return false;
    } finally {
      processingRef.current = false;
      safeSetState(prev => ({ ...prev, isProcessing: false }));
    }
  }, [router, supabase, safeSetState, logDeepLinkEvent]);

  const clearError = useCallback(() => {
    safeSetState(prev => ({ ...prev, error: null }));
  }, [safeSetState]);

  useEffect(() => {
    const isNative =
      typeof window !== 'undefined' && Capacitor.isNativePlatform();

    if (!isNative) return;

    mountedRef.current = true;

    const registerListeners = async () => {
      try {
        const appUrlOpenHandle = await CapApp.addListener(
          'appUrlOpen',
          async (event) => {
            console.log('[DeepLink] App opened with URL:', event.url);
            await handleDeepLink(event.url);
          }
        );
        appUrlOpenListenerRef.current = appUrlOpenHandle;

        const browserFinishedHandle = await Browser.addListener(
          'browserFinished',
          async () => {
            console.log('[DeepLink] Browser finished, checking session...');

            try {
              const { data: { session } } = await supabase.auth.getSession();

              if (session && mountedRef.current) {
                console.log('[DeepLink] ✅ Session found after browser close');
                await logDeepLinkEvent(
                  'browser_finished_session_found',
                  'browser-finished',
                  null
                );
                toast.success('Login berhasil!');
                safeSetState(prev => ({ ...prev, hasProcessed: true }));
                router.replace('/dashboard');
              } else if (!session) {
                console.log('[DeepLink] No session after browser close');
              }
            } catch (err) {
              console.error('[DeepLink] Browser finished check error:', err);
            }
          }
        );
        browserFinishedListenerRef.current = browserFinishedHandle;

        listenersRegisteredRef.current = true;
        console.log('[DeepLink] ✅ Listeners registered successfully');
      } catch (err) {
        console.error('[DeepLink] Failed to register listeners:', err);
      }
    };

    registerListeners();

    return () => {
      mountedRef.current = false;

      const removeListener = async (
        listenerRef: React.MutableRefObject<PluginListenerHandle | null>
      ) => {
        const listener = listenerRef.current;
        if (listener && typeof listener.remove === 'function') {
          try {
            await listener.remove();
          } catch (err) {
            console.error('[DeepLink] Listener removal error:', err);
          }
        }
        listenerRef.current = null;
      };

      Promise.all([
        removeListener(appUrlOpenListenerRef),
        removeListener(browserFinishedListenerRef),
      ]).catch(err => {
        console.error('[DeepLink] Cleanup error:', err);
      });

      listenersRegisteredRef.current = false;

      processedUrlsRef.current.clear();
      processingRef.current = false;
      retryCountRef.current = 0;
      currentRetryUrlRef.current = null;
    };
  }, [handleDeepLink, logDeepLinkEvent, safeSetState, router, supabase]);

  return {
    isProcessing: state.isProcessing,
    hasProcessed: state.hasProcessed,
    lastProcessedUrl: state.lastProcessedUrl,
    error: state.error,
    clearError,
  };
}