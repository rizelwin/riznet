// lib/auth-helpers.ts
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

/**
 * ✅ Get current user dari Supabase
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error) {
    console.error('Get user error:', error);
    return null;
  }
  
  return user;
}

/**
 * ✅ Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * ✅ Check if user is admin
 */
export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser();
  
  if (!user) return false;
  
  const adminEmails = ['rizelwinhaner@gmail.com'];
  const userEmail = user.email?.toLowerCase() || '';
  const userRole = user.user_metadata?.role?.toLowerCase() || '';
  
  return adminEmails.includes(userEmail) || userRole === 'admin';
}

/**
 * ✅ Logout user
 */
export async function logout(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
}

/**
 * ✅ Get user profile dengan metadata
 */
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role?: string;
  createdAt: string;
}

export async function getUserProfile(): Promise<UserProfile | null> {
  const user = await getCurrentUser();
  
  if (!user) return null;
  
  return {
    id: user.id,
    email: user.email || '',
    name: user.user_metadata?.full_name || 
          user.user_metadata?.name || 
          user.email?.split('@')[0] || 'User',
    avatar: user.user_metadata?.avatar_url || 
            user.user_metadata?.picture || 
            user.user_metadata?.avatar,
    role: user.user_metadata?.role || 'user',
    createdAt: user.created_at,
  };
}

/**
 * ✅ Update user profile
 */
export async function updateUserProfile(updates: {
  name?: string;
  avatar?: string;
}): Promise<boolean> {
  const supabase = createClient();
  
  const { error } = await supabase.auth.updateUser({
    data: {
      full_name: updates.name,
      avatar_url: updates.avatar,
    },
  });
  
  if (error) {
    console.error('Update profile error:', error);
    return false;
  }
  
  return true;
}

/**
 * ✅ Change password
 */
export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = createClient();
  
  // Verify current password
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user?.email) {
    return { success: false, error: 'User not found' };
  }
  
  // Sign in with current password to verify
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });
  
  if (signInError) {
    return { success: false, error: 'Current password is incorrect' };
  }
  
  // Update password
  const { error: updateError } = await supabase.auth.updateUser({
    password: newPassword,
  });
  
  if (updateError) {
    return { success: false, error: updateError.message };
  }
  
  return { success: true };
}