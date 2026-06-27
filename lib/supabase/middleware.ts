import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { User } from '@supabase/supabase-js';

export interface SessionResult {
  response: NextResponse;
  user: User | null;
  isAdmin?: boolean;
  error?: string;
}

export async function updateSession(request: NextRequest): Promise<SessionResult> {
  const supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              request.cookies.set(name, value);
              
              supabaseResponse.cookies.set(name, value, options);
            });
          } catch (error) {
            console.error('[Middleware] Cookie set error:', error);
          }
        },
      },
    }
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.warn('[Middleware] getUser error:', error.message);
    return {
      response: supabaseResponse,
      user: null,
      isAdmin: false,
      error: error.message,
    };
  }

  let isAdmin = false;
  if (user) {
    try {
      const adminEmails = ['rizelwinhaner@gmail.com'];
      if (adminEmails.includes(user.email?.toLowerCase() || '')) {
        isAdmin = true;
      } else {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, is_admin')
          .eq('id', user.id)
          .single();

        isAdmin = 
          profile?.role === 'admin' || 
          profile?.role === 'super_admin' || 
          profile?.is_admin === true;
      }
    } catch (error) {
      console.error('[Middleware] Admin check error:', error);
    }
  }

  return {
    response: supabaseResponse,
    user,
    isAdmin,
    error: undefined,
  };
}