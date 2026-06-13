import { type NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

// ✅ Centralized configuration
const CONFIG = {
  adminEmails: ['rizelwinhaner@gmail.com'],
  publicPaths: ['/', '/about', '/services', '/contact', '/artikel', '/blog', '/faq', '/privacy', '/terms'],
  authPaths: {
    login: '/login',
    signup: '/signup',
    // ✅ HAPUS postLogin dan postSignup
  },
  protectedPaths: {
    dashboard: '/dashboard',
    settings: '/settings',
    admin: '/admin',
  },
};

// ✅ Helper: Check if path should skip middleware
function shouldSkipMiddleware(pathname: string): boolean {
  return (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    // ✅ Include path auth baru
    pathname.startsWith('/login/api') ||
    pathname.startsWith('/auth/callback') ||
    pathname.startsWith('/auth/login')
  );
}

// ✅ Helper: Check if user is admin
function isAdmin(user: any): boolean {
  if (!user) return false;
  
  const userEmail = user.email?.trim().toLowerCase() || '';
  const userRole = (user.user_metadata?.role || '').toString().trim().toLowerCase();
  
  return CONFIG.adminEmails.includes(userEmail) || userRole === 'admin';
}

// ✅ Helper: Create redirect response with consistent params
function createRedirect(request: NextRequest, targetPath: string, params?: Record<string, string>) {
  const url = request.nextUrl.clone();
  url.pathname = targetPath;
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }
  
  return NextResponse.redirect(url);
}

// ✅ Helper: Log with structured format
function log(level: 'info' | 'warn' | 'error', message: string, data?: any) {
  if (process.env.NODE_ENV === 'development') {
    const timestamp = new Date().toISOString();
    console[level](`[${timestamp}] [Middleware] ${message}`, data || '');
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ✅ Skip middleware for public/static paths
  if (shouldSkipMiddleware(pathname)) {
    return NextResponse.next();
  }

  // ✅ Wrap in try-catch to prevent crashes
  try {
    const { response, user, error } = await updateSession(request);

    log('info', `Path: ${pathname}, User: ${user?.email || 'null'}`);

    // ✅ Handle protected routes (dashboard & settings)
    if (pathname === CONFIG.protectedPaths.dashboard || pathname === CONFIG.protectedPaths.settings) {
      if (!user) {
        return createRedirect(request, CONFIG.authPaths.login, { next: pathname });
      }
      return response;
    }

    // ✅ Handle admin routes
    if (pathname.startsWith(CONFIG.protectedPaths.admin)) {
      if (!user) {
        return createRedirect(request, CONFIG.authPaths.login, { next: pathname });
      }

      if (!isAdmin(user)) {
        log('warn', `Unauthorized admin access attempt: ${user.email}`, { pathname });
        
        return createRedirect(request, '/', { error: 'unauthorized' });
      }

      log('info', `Admin access granted: ${user.email} to ${pathname}`);
      return response;
    }

    // ✅ Redirect logged-in users away from auth pages
    // ✅ Langsung ke /dashboard (bukan /login)
    if (user && (pathname === CONFIG.authPaths.login || pathname === CONFIG.authPaths.signup)) {
      return createRedirect(request, CONFIG.protectedPaths.dashboard);
    }

    return response;
  } catch (error: any) {
    log('error', 'Middleware error', { pathname, error: error.message });
    
    // ✅ Graceful degradation - don't block the app
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files (svg, png, jpg, etc)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt|xml|json|css|js|woff2?|ico)$).*)',
  ],
};