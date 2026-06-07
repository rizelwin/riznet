// app/middleware.ts
import { type NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { AUTH_BASE_URL, APP_BASE_URL } from '@/lib/config';

const AUTH_REDIRECT_PATHS = ['/login', '/signup', '/forgot-password'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (AUTH_REDIRECT_PATHS.some(path => pathname.startsWith(path))) {
    const endpoint = pathname === '/signup' 
      ? '/auth/register' 
      : pathname === '/forgot-password'
        ? '/auth/forgot-password'
        : '/auth/login';

    const redirectParam = encodeURIComponent(request.url);
    const targetUrl = `${AUTH_BASE_URL}${endpoint}?redirect=${redirectParam}`;
    
    return NextResponse.redirect(new URL(targetUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [...AUTH_REDIRECT_PATHS],
};