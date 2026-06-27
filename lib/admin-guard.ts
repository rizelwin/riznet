import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

const ADMIN_EMAILS = [
  'rizelwinhaner@gmail.com',
];

export async function requireAdmin() {
  const supabase = await createClient();
  
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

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

  const metadataRole = (user.user_metadata?.role || '').toString().toLowerCase();
  if (metadataRole === 'admin' || metadataRole === 'super_admin') {
    return { error: null, user };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role === 'admin' || profile?.role === 'super_admin') {
    return { error: null, user };
  }

  console.warn(`[Admin Guard] Forbidden access: ${user.email}`);
  return {
    error: NextResponse.json(
      { error: "Forbidden - Admin access required" },
      { status: 403 }
    ),
    user: null,
  };
}