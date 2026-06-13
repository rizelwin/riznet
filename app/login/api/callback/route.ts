import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') ?? '/dashboard';
  const origin = requestUrl.origin;

  console.log('[Callback] === START ===');
  console.log('[Callback] URL:', requestUrl.toString());
  console.log('[Callback] Code:', code ? 'Present ✓' : 'Missing ✗');
  console.log('[Callback] Next:', next);
  console.log('[Callback] Origin:', origin);

  if (!code) {
    console.error('[Callback] ❌ No code provided');
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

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
            console.log('[Callback] 🍪 Setting', cookiesToSet.length, 'cookies');
            
            cookiesToSet.forEach(({ name, value, options }) => {
              request.cookies.set(name, value);
              
              const response = NextResponse.redirect(`${origin}${next}`);
              response.cookies.set(name, value, {
                ...options,
                path: '/',
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production',
                httpOnly: false,
                maxAge: options.maxAge || 60 * 60 * 24 * 7,
              });
            });
          },
        },
      }
    );

    console.log('[Callback] 🔑 Exchanging code for session...');
    
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error('[Callback] ❌ Exchange error:', error.message);
      return NextResponse.redirect(`${origin}/login?error=exchange_failed`);
    }

    const { user, session } = data;
    
    if (!user) {
      console.error('[Callback] ❌ No user data');
      return NextResponse.redirect(`${origin}/login?error=no_user`);
    }

    console.log('[Callback] ✅ Session created for:', user.email);
    console.log('[Callback] 🎯 Redirecting to:', next);
    console.log('[Callback] === END ===\n');

    const response = NextResponse.redirect(`${origin}${next}`);
  
    if (session) {
      response.cookies.set('sb-access-token', session.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      
      response.cookies.set('sb-refresh-token', session.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
    
  } catch (error: any) {
    console.error('[Callback] ❌ Unexpected error:', error);
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error.message)}`);
  }
}