// middleware.ts
import { type NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/auth/callback') ||
    pathname.startsWith('/auth/login') ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|woff2?|txt|xml|json)$/)
  ) {
    return NextResponse.next();
  }

  const { response, user } = await updateSession(request);

  if (pathname === '/post-signup') {
    if (!user) {
      return NextResponse.redirect(new URL('/signup', request.url));
    }
    return response;
  }

  if (pathname === '/post-login') {
    if (!user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    return response;
  }

  if (pathname.startsWith('/admin')) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirect', pathname);
      return NextResponse.redirect(url);
    }

    const userEmail = user.email?.trim().toLowerCase();
    const userRole = (user.user_metadata?.role || '').toString().trim().toLowerCase();
    const isAdmin = ADMIN_EMAILS.includes(userEmail!) || userRole === 'admin';

    if (!isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      url.searchParams.set('error', 'unauthorized');
      return NextResponse.redirect(url);
    }
  }

  if (user && (pathname === '/login' || pathname === '/signup')) {
    const url = request.nextUrl.clone();
    url.pathname = '/post-login';
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt|xml|json)$).*)',
  ],
};