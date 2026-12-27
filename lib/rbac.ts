// lib/rbac.ts
import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { isDevMode, getDevUser } from '@/lib/dev-mode';

export type UserRole = 'admin' | 'super_admin' | 'technician' | 'customer';

export const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

export async function getUser() {
  if (isDevMode()) {
    const devUser = getDevUser();
    return { 
      id: devUser.id, 
      email: devUser.email,
      user_metadata: {
        role: devUser.role,
        full_name: devUser.full_name,
      }
    };
  }
  
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    return null;
  }
  
  return user;
}

export async function getUserRole(): Promise<UserRole> {
  if (isDevMode()) return 'admin';
  
  const user = await getUser();
  if (!user) return 'customer';

  if (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return 'admin';
  }

  const tokenRole = (user.user_metadata?.role as string)?.toLowerCase();
  if (tokenRole === 'admin' || tokenRole === 'super_admin') {
    return tokenRole as UserRole;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  if (error) {
    console.error('[RBAC] Error fetching user role:', error);
    return 'customer';
  }

  return (data?.role as UserRole) || 'customer';
}

export async function isAdmin(): Promise<boolean> {
  const role = await getUserRole();
  return role === 'admin' || role === 'super_admin';
}

export async function requireAuth() {
  const user = await getUser();
  if (!user) {
    redirect('/login?redirect=/dashboard');
  }
  return user;
}

export async function requireRole(allowedRoles: UserRole[]) {
  await requireAuth();
  const role = await getUserRole();
  if (!allowedRoles.includes(role)) {
    redirect('/dashboard'); 
  }
}

export async function requireAdmin() {
  await requireRole(['admin', 'super_admin']);
}