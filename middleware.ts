import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { isDevMode } from '@/lib/dev-mode';

const PROTECTED_ROUTES = [
  '/dashboard',
  '/profile',
  '/settings',
  '/admin',
] as const;

const ADMIN_ROUTES = [
  '/dashboard/admin',
  '/admin',
] as const;

const SKIP_AUTH_ROUTES = [
  '/auth/callback',
  '/auth/confirm',
  '/auth/verify',
  '/auth/mobile-callback',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
] as const;

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/pricing',
  '/features',
  '/blog',
  '/artikel',
  '/help',
  '/faq',
  '/terms',
  '/privacy',
  '/cookie',
  '/disclaimer',
  '/copyright',
  '/services',
  '/tracking',
  '/shop',
  '/careers',
] as const;

function isStaticFile(pathname: string): boolean {
  return (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  );
}

function shouldSkipAuth(pathname: string): boolean {
  return SKIP_AUTH_ROUTES.some(route => pathname === route || pathname.startsWith(route + '/'));
}

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );
}

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some(route => pathname.startsWith(route));
}

function isAdminRoute(pathname: string): boolean {
  return ADMIN_ROUTES.some(route => pathname.startsWith(route));
}

function isValidRedirectUrl(url: string): boolean {
  if (!url.startsWith('/')) return false;
  if (url.startsWith('//')) return false;
  if (url.toLowerCase().startsWith('javascript:')) return false;
  if (url.toLowerCase().startsWith('data:')) return false;
  return true;
}

function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (isStaticFile(pathname)) {
    return NextResponse.next();
  }
  
  if (shouldSkipAuth(pathname)) {
    let response = NextResponse.next({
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
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options);
            });
          },
        },
      }
    );

    if (pathname !== '/auth/callback' && pathname !== '/auth/confirm') {
       await supabase.auth.getUser();
       
       const { data: { user } } = await supabase.auth.getUser();
       if (user) {
         return NextResponse.redirect(new URL('/dashboard', request.url));
       }
    }
    
    return addSecurityHeaders(response);
  }
  
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }
  
  if (!isProtectedRoute(pathname)) {
    return NextResponse.next();
  }

  if (isDevMode()) {
    const response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
    response.headers.set('x-user-id', 'dev-admin-uuid-12345-67890');
    response.headers.set('x-user-role', 'admin');
    response.headers.set('x-user-email', 'rizelwinhaner@gmail.com');
    response.headers.set('x-dev-mode', 'true');
    return addSecurityHeaders(response);
  }
  
  let response = NextResponse.next({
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
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    const redirectUrl = new URL('/login', request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }
  
  if (isAdminRoute(pathname)) {
    const userRole = user.user_metadata?.role?.toLowerCase() || '';
    const userEmail = user.email?.toLowerCase() || '';
    const isAdmin = 
      userRole === 'admin' || 
      userRole === 'super_admin' ||
      userEmail === 'rizelwinhaner@gmail.com';
    
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }
  
  response.headers.set('x-user-id', user.id);
  response.headers.set('x-user-role', user.user_metadata?.role || '');
  response.headers.set('x-user-email', user.email || '');
  
  return addSecurityHeaders(response);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};