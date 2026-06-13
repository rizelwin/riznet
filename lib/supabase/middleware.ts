import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { User } from '@supabase/supabase-js';

export interface SessionResult {
  response: NextResponse;
  user: User | null;
  error?: string;
}

function validateEnv() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL is not defined');
  }
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY is not defined');
  }
}

export async function updateSession(request: NextRequest): Promise<SessionResult> {
  try {
    validateEnv();
  } catch (error: any) {
    console.error('[Middleware] ❌ Environment validation failed:', error.message);
    return {
      response: NextResponse.next({ request: { headers: request.headers } }),
      user: null,
      error: 'Environment configuration error',
    };
  }

  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
 
              request.cookies.set(name, value);
 
              supabaseResponse.cookies.set(name, value, {
                ...options,
                path: '/',
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production',
   
                domain: process.env.NODE_ENV === 'production' && request.nextUrl.hostname.includes('riznetofficial.com')
                  ? '.riznetofficial.com'
                  : undefined,
                httpOnly: false, // ✅ Ubah ke false agar bisa dibaca client
                maxAge: 60 * 60 * 24 * 7, // 7 days
              });
            });
          },
        },
      }
    );

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    // Jika ada session dan belum expired, gunakan
    if (session && !sessionError) {
      const expiresAt = session.expires_at;
      const now = Math.floor(Date.now() / 1000);
      const isExpired = expiresAt && expiresAt < now;
      
      if (!isExpired) {
        if (process.env.NODE_ENV === 'development') {
          console.log('[Middleware] ✅ Session valid for:', session.user?.email);
        }
        
        return {
          response: supabaseResponse,
          user: session.user,
        };
      }
      
      // Token expired, perlu refresh
      if (process.env.NODE_ENV === 'development') {
        console.log('[Middleware] 🔄 Session expired, refreshing...');
      }
    }


    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('[Middleware] ⚠️ getUser error:', userError.message);
      }
      
      return {
        response: supabaseResponse,
        user: null,
        error: userError.message,
      };
    }

    if (user) {
      if (process.env.NODE_ENV === 'development') {
        console.log('[Middleware] ✅ User verified via getUser:', user.email);
      }
    }

    return {
      response: supabaseResponse,
      user,
    };
  } catch (error: any) {
    console.error('[Middleware] ❌ Unexpected error:', error.message);

    return {
      response: supabaseResponse,
      user: null,
      error: error.message || 'Session check failed',
    };
  }
}