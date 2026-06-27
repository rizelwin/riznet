import { type NextRequest, NextResponse } from 'next/server';

const LEGACY_ADMIN_REDIRECTS: Record<string, string> = {
  '/admin': '/dashboard',
  '/admin/dashboard': '/dashboard',
  '/admin/users': '/dashboard/users',
  '/admin/reviews': '/dashboard/reviews',
  '/admin/services': '/dashboard/services',
  '/admin/comments': '/dashboard/comments',
  '/admin/activity': '/dashboard/activity',
  '/admin/analytics': '/dashboard/analytics',
  '/admin/announcements': '/dashboard/announcements',
  '/admin/database': '/dashboard/database',
  '/admin/feedback': '/dashboard/feedback',
  '/admin/maintenance': '/dashboard/maintenance',
  '/admin/notifications': '/dashboard/notifications',
  '/admin/promos': '/dashboard/promos',  '/admin/settings': '/dashboard/settings',
};

function shouldSkipMiddleware(pathname: string): boolean {
  if (pathname.startsWith('/_next')) return true;
  
  if (pathname.startsWith('/api')) return true;
  if (pathname.startsWith('/login/api')) return true;
  if (pathname.startsWith('/signup/api')) return true;
  
  if (pathname.startsWith('/auth/callback')) return true;
  if (pathname.startsWith('/auth/login')) return true;
  if (pathname.startsWith('/login/verify')) return true;
  
  const staticExtensions = [
    '.webp', '.jpg', '.jpeg', '.png', '.gif', '.svg', '.ico',
    '.txt', '.xml', '.json', '.css', '.js', '.woff', '.woff2',
    '.ttf', '.otf', '.mp4', '.webm', '.mp3', '.wav',
  ];
  
  if (staticExtensions.some(ext => pathname.endsWith(ext))) return true;
  
  if (['/robots.txt', '/sitemap.xml', '/manifest.json', '/ads.txt', '/app-ads.txt'].includes(pathname)) {
    return true;
  }
  
  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (shouldSkipMiddleware(pathname)) {
    return NextResponse.next();
  }

  try {
 
    for (const [oldPath, newPath] of Object.entries(LEGACY_ADMIN_REDIRECTS)) {
      if (pathname === oldPath || pathname.startsWith(oldPath + '/')) {
        const remainingPath = pathname.slice(oldPath.length);
        const url = request.nextUrl.clone();
        url.pathname = newPath + remainingPath;
        return NextResponse.redirect(url, 308);
      }
    }

    return NextResponse.next();
    
  } catch (error) {
    console.error('[Middleware] Error:', error);
    return NextResponse.next();
  }
}


export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|txt|xml|json|css|js|woff2?|ico|mp4|webm|mp3)$).*)',
  ],
};