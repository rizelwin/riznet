import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Capacitor } from '@capacitor/core';

let supabaseInstance: SupabaseClient | null = null;

export function isNativePlatform(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Capacitor.isNativePlatform();
  } catch (error) {
    console.warn('[Supabase] Capacitor detection failed:', error);
    return false;
  }
}

export function getRedirectUrl(path: string = '/auth/callback'): string {
  if (isNativePlatform()) {
    return `riznet://${path}`;
  }
  if (typeof window === 'undefined') {
    throw new Error('getRedirectUrl() requires window object');
  }
  return `${window.location.origin}${path}`;
}

function validateEnv(): void {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error(
      '[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL environment variable'
    );
  }
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error(
      '[Supabase] Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable'
    );
  }
}

export function createClient(): SupabaseClient {
  if (supabaseInstance) {
    return supabaseInstance;
  }

  validateEnv();

  const isNative = isNativePlatform();
  
  supabaseInstance = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        flowType: 'pkce',
        detectSessionInUrl: true,
        autoRefreshToken: true,
        persistSession: true,
        storage: isNative ? window.localStorage : undefined,
      },
      global: {
        headers: {
          'x-client-info': 'riznet-web/0.6.4',
        },
      },
    }
  );

  return supabaseInstance;
}

export function getSupabaseBrowserClient(): SupabaseClient {
  if (typeof window === 'undefined') {
    throw new Error(
      '[Supabase] getSupabaseBrowserClient() can only be used in browser environment.'
    );
  }
  return createClient();
}

export function resetClient(): void {
  supabaseInstance = null;
}

export async function isAuthenticated(): Promise<boolean> {
  try {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  } catch (error) {
    console.error('[Supabase] Auth check failed:', error);
    return false;
  }
}

export async function getCurrentUser() {
  try {
    const supabase = createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error) {
      console.error('[Supabase] Get user failed:', error);
      return null;
    }
    
    return user;
  } catch (error) {
    console.error('[Supabase] Get user exception:', error);
    return null;
  }
}

export default createClient;