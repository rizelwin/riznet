// lib/rbac.ts
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { isDevMode } from '@/lib/dev-mode';

export type UserRole = 'admin' | 'super_admin' | 'technician' | 'customer';

export const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

export async function getUser() {
  if (isDevMode()) {
    return { id: 'dev-admin-uuid-12345', email: 'rizelwinhaner@gmail.com' };
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function getUserRole(): Promise<UserRole> {
  if (isDevMode()) return 'admin';
  
  const user = await getUser();
  if (!user) return 'customer';

  if (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return 'admin';
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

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