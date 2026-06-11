// app/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  
  const REDIRECT_URI = `${origin}/auth/callback`;

  const url = new URL(GOOGLE_AUTH_URL);
  url.searchParams.set('client_id', CLIENT_ID);
  url.searchParams.set('redirect_uri', REDIRECT_URI);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('access_type', 'offline');
  url.searchParams.set('prompt', 'consent');

  const next = request.nextUrl.searchParams.get('next');
  const response = NextResponse.redirect(url);
  
  if (next && next.startsWith('/')) {
    response.cookies.set('oauth_redirect_to', next, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 5,
      path: '/',
      sameSite: 'lax',
    });
  }

  return response;
}