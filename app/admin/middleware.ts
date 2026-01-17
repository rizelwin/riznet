// app/admin/middleware.ts
import { type NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!; // ⚠️ Use SERVICE ROLE KEY (not anon key)

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase environment variables');
}

export async function middleware(request: NextRequest) {
  // Get the auth token from the official Supabase cookie
  const token = request.cookies.get('__Secure-auth.token')?.value;

  if (!token) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirectedFrom', '/admin');
    return NextResponse.redirect(url);
  }

  try {
    // Step 1: Decode JWT to get user ID (optional, but faster)
    // For simplicity, we'll just call getUser via REST

    // Step 2: Use Supabase REST API with Service Role Key (bypass RLS)
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_user_by_token`, {
      method: 'POST',
      headers: {
        apiKey: SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
    });

    if (!res.ok) {
      throw new Error('Invalid session');
    }

    const userData = await res.json();
    const userId = userData.id;

    // Step 3: Check if user is admin
    const profileRes = await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}&select=role`,
      {
        headers: {
          apiKey: SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        },
      }
    );

    if (!profileRes.ok) {
      throw new Error('Profile fetch failed');
    }

    const profiles = await profileRes.json();
    const isAdmin = profiles.length > 0 && profiles[0].role === 'admin';

    if (!isAdmin) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    const url = new URL('/login', request.url);
    url.searchParams.set('error', 'invalid_session');
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ['/admin/:path*'],
};