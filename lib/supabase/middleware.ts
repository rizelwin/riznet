// lib/supabase/middleware.ts

import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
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
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return supabaseResponse;
}


export async function createMiddlewareClient(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  return { supabase, response };
}


export async function isAdminUser(request: NextRequest): Promise<boolean> {
  const { supabase } = await createMiddlewareClient(request);
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return false;

  const adminEmails = ['rizelwinhaner@gmail.com'];
  const userEmail = user.email?.toLowerCase() || '';

  if (adminEmails.includes(userEmail)) {
    return true;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, is_admin')
    .eq('id', user.id)
    .maybeSingle();

  return (
    profile?.role === 'admin' ||
    profile?.role === 'super_admin' ||
    profile?.is_admin === true
  );
}


export async function requireAuth(request: NextRequest) {
  const { supabase } = await createMiddlewareClient(request);
  const { data: { user }, error } = await supabase.auth.getUser();

  if (!user || error) {
    throw new Error('Authentication required');
  }

  return user;
}


export async function requireAdmin(request: NextRequest) {
  const user = await requireAuth(request);
  const isAdmin = await isAdminUser(request);

  if (!isAdmin) {
    throw new Error('Admin access required');
  }

  return user;
}