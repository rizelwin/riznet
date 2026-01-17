// app/auth/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const origin = url.origin;

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=no_code', origin));
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error || !data?.session) {
      throw new Error(error?.message || 'No session');
    }

    const { access_token, refresh_token, user } = data.session;

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    };

    const response = NextResponse.redirect(new URL('/', origin));

    response.cookies.set('sb-access-token', access_token, cookieOptions);
    response.cookies.set('sb-refresh-token', refresh_token, cookieOptions);

    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    let redirectTo = '/';
    if (profileData?.role === 'admin') {
      redirectTo = '/admin/dashboard';
    } else {
      const nextCookie = await cookies();
      const next = nextCookie.get('oauth_redirect_to')?.value;
      if (next && next.startsWith('/')) {
        redirectTo = next;
        response.cookies.delete('oauth_redirect_to');
      }
    }

    response.headers.set('Location', redirectTo);
    return response;
  } catch (err) {
    console.error('Auth callback error:', err);
    return NextResponse.redirect(new URL('/login?error=server', origin));
  }
}