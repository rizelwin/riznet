// lib/admin-guard.ts
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

async function getServerUser() {
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      return { user: null, error: error?.message || 'No user found' };
    }

    return { user, error: null };
  } catch (error: any) {
    console.error('[AdminGuard] Error getting user:', error);
    return { user: null, error: error.message || 'Auth error' };
  }
}

export async function requireAdmin() {
  const supabase = await createClient();
  
  const { user, error: authError } = await getServerUser();

  if (authError || !user) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized - Please login" },
        { status: 401 }
      ),
      user: null,
    };
  }

  const userEmail = user.email?.toLowerCase() || '';
  if (ADMIN_EMAILS.includes(userEmail)) {
    return { error: null, user };
  }

  const tokenRole = (user.user_metadata?.role as string)?.toLowerCase() || '';
  if (tokenRole === 'admin' || tokenRole === 'super_admin') {
    return { error: null, user };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, is_admin')
    .eq('id', user.id)
    .maybeSingle();

  const profileRole = profile?.role?.toLowerCase() || '';
  if (profileRole === 'admin' || profileRole === 'super_admin' || profile?.is_admin === true) {
    return { error: null, user };
  }

  console.warn(`[AdminGuard] Forbidden access: ${user.email}`);
  return {
    error: NextResponse.json(
      { error: "Forbidden - Admin access required" },
      { status: 403 }
    ),
    user: null,
  };
}


export async function isAdmin(): Promise<boolean> {
  const { user, error } = await getServerUser();
  if (!user || error) return false;

  const userEmail = user.email?.toLowerCase() || '';
  if (ADMIN_EMAILS.includes(userEmail)) return true;

  const tokenRole = (user.user_metadata?.role as string)?.toLowerCase() || '';
  if (tokenRole === 'admin' || tokenRole === 'super_admin') return true;

  return false;
}


export async function requireAuth() {
  const { user, error } = await getServerUser();

  if (error || !user) {
    return {
      error: NextResponse.json(
        { error: "Unauthorized - Please login" },
        { status: 401 }
      ),
      user: null,
    };
  }

  return { error: null, user };
}