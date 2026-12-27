'use client';

import { useAuth } from './useAuth';

interface UserInfo {
  user: any | null;
  isAdmin: boolean;
  isLoading: boolean;
}

export function useUserInfo(): UserInfo {
  const { user, profile, loading, isAdmin } = useAuth();

  return {
    user,
    isAdmin,
    isLoading: loading,
  };
}