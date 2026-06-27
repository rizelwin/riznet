'use client';

import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

export interface AuthState {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  userName: string;
  userEmail: string;
  avatarUrl: string;
}

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

export async function checkIsAdminClient(user: User | null): Promise<boolean> {
  if (!user) return false;
  
  const userEmail = user.email?.trim().toLowerCase() || '';
  if (ADMIN_EMAILS.includes(userEmail)) {
    return true;
  }
  
  const metadataRole = (user.user_metadata?.role || '').toString().trim().toLowerCase();
  if (metadataRole === 'admin' || metadataRole === 'super_admin') {
    return true;
  }
  
  try {
    const supabase = createClient();
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('role, is_admin')
      .eq('id', user.id)
      .single();
    
    if (error) return false;
    
    return (
      profile?.role === 'admin' || 
      profile?.role === 'super_admin' || 
      profile?.is_admin === true
    );
  } catch {
    return false;
  }
}


export async function getAuthState(): Promise<AuthState> {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return {
        user: null,
        isAdmin: false,
        isLoading: false,
        userName: '',
        userEmail: '',
        avatarUrl: '',
      };
    }
    
    const isAdmin = await checkIsAdminClient(user);
    
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, avatar_url')
      .eq('id', user.id)
      .maybeSingle();
    
    return {
      user,
      isAdmin,
      isLoading: false,
      userName: profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
      userEmail: user.email || '',
      avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url || '',
    };
  } catch (error) {
    console.error('[Client Auth] Error:', error);
    return {
      user: null,
      isAdmin: false,
      isLoading: false,
      userName: '',
      userEmail: '',
      avatarUrl: '',
    };
  }
}

export async function requireAuth(redirectTo: string = '/login'): Promise<User | null> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user && typeof window !== 'undefined') {
    window.location.href = `${redirectTo}?next=${encodeURIComponent(window.location.pathname)}`;
    return null;
  }
  
  return user;
}

export async function requireAdmin(redirectTo: string = '/dashboard'): Promise<boolean> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    if (typeof window !== 'undefined') {
      window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
    }
    return false;
  }
  
  const isAdmin = await checkIsAdminClient(user);
  
  if (!isAdmin && typeof window !== 'undefined') {
    window.location.href = redirectTo;
    return false;
  }
  
  return true;
}