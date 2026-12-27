'use client';

import { useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import type { UserInfo } from '../types';

export function useUser() {
  const { user: authUser, profile, loading, isAdmin } = useAuth();

  const userInfo = useMemo<UserInfo | null>(() => {
    if (!authUser) return null;

    return {
      id: authUser.id,
      name: profile?.full_name || authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'User',
      email: authUser.email || '',
      avatar: profile?.avatar_url || authUser.user_metadata?.avatar_url || null,
      provider_avatar_url: profile?.provider_avatar_url || authUser.user_metadata?.avatar_url || null,
      auth_provider: profile?.auth_provider || 'email',
    };
  }, [authUser, profile]);

  const adminName = profile?.full_name || authUser?.user_metadata?.full_name || 'Admin';

  return { 
    user: userInfo, 
    isAdmin, 
    isLoading: loading, 
    adminName 
  };
}