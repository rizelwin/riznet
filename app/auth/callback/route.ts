// app/auth/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const sessionParam = searchParams.get('session');
  const redirectTo = searchParams.get('redirect') ?? '/';
  
  const supabase = await createClient();

  if (sessionParam) {
    try {
      if (!/^[A-Za-z0-9+/=_-]+$/.test(sessionParam)) {
        throw new Error('Invalid session format');
      }

      let decoded: any;
      try {
        decoded = JSON.parse(atob(sessionParam));
      } catch {
        throw new Error('Failed to decode session data');
      }

      const { access_token, refresh_token } = decoded;

      if (!access_token || !refresh_token) {
        throw new Error('Missing tokens in session data');
      }

      if (typeof access_token !== 'string' || typeof refresh_token !== 'string') {
        throw new Error('Invalid token types');
      }

      console.log('🔑 Setting session from auth app...');

      const { data, error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (error) {
        console.error('❌ Set session error:', error);
        throw error;
      }

      if (!data.session || !data.user) {
        throw new Error('Session creation failed');
      }

      const user = data.user;
      console.log('✅ Session set successfully:', user.email);

      const finalRedirect = determineRedirect(user, redirectTo);
      
      const res = NextResponse.redirect(new URL(finalRedirect, origin));

      res.cookies.delete('oauth_redirect_to');

      res.cookies.set('auth_callback_visited', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60, // 1 menit
        path: '/',
        sameSite: 'lax',
      });
      
      return res;
    } catch (err: any) {
      console.error('❌ Session param error:', err);

      const userFriendlyError = err.message?.includes('Invalid') 
        ? 'invalid_session'
        : 'session_error';
      
      return NextResponse.redirect(
        new URL(`/login?error=${userFriendlyError}`, origin)
      );
    }
  }

  if (code) {
    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      
      if (error) {
        console.error('❌ Code exchange error:', error);
        throw error;
      }

      if (!data.session || !data.user) {
        throw new Error('Session creation failed');
      }

      const user = data.user;
      console.log('✅ OAuth session set:', user.email);

      const finalRedirect = determineRedirect(user, redirectTo);
      
      const res = NextResponse.redirect(new URL(finalRedirect, origin));
      res.cookies.delete('oauth_redirect_to');
      return res;
    } catch (err: any) {
      console.error('❌ Code exchange error:', err);
      return NextResponse.redirect(
        new URL('/login?error=oauth_failed', origin)
      );
    }
  }

  console.warn('⚠️ No code or session param in callback');
  return NextResponse.redirect(new URL('/login?error=no_code', origin));
}

function determineRedirect(user: any, defaultRedirect: string): string {
  if (!user) return '/';

  try {
    const userRole = (user.user_metadata?.role || '')
      .toString()
      .trim()
      .toLowerCase();
    const isAdminEmail = user.email?.trim().toLowerCase() === 'rizelwinhaner@gmail.com';
    const isAdmin = userRole === 'admin' || isAdminEmail;

    const createdAt = new Date(user.created_at).getTime();
    const isNewUser = !isNaN(createdAt) && (Date.now() - createdAt) < 5 * 60 * 1000;

    // Priority-based redirect
    if (isNewUser && !isAdmin) {
      return '/post-signup';
    }
    
    if (isAdmin) {
      return '/post-login';
    }

    if (defaultRedirect && defaultRedirect.startsWith('/') && !defaultRedirect.startsWith('//')) {
      if (defaultRedirect.startsWith('/admin')) {
        return '/';
      }
      return defaultRedirect;
    }
    
    return '/';
  } catch (err) {
    console.error('Redirect determination error:', err);
    return '/';
  }
}