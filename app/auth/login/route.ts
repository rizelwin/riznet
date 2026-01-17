// app/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
const REDIRECT_URI = `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`;

export async function GET(request: NextRequest) {
  const url = new URL(GOOGLE_AUTH_URL);
  url.searchParams.set('client_id', CLIENT_ID);
  url.searchParams.set('redirect_uri', REDIRECT_URI);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('access_type', 'offline');
  url.searchParams.set('prompt', 'consent');

  const next = request.nextUrl.searchParams.get('next');
  if (next && next.startsWith('/')) {
    const cookieValue = encodeURIComponent(next);
    return NextResponse.redirect(url, {
      headers: {
        'Set-Cookie': `oauth_redirect_to=${cookieValue}; Path=/; HttpOnly; Max-Age=300; Secure; SameSite=Lax`,
      },
    });
  }

  return NextResponse.redirect(url);
}