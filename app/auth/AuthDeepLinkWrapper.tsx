"use client";

import { useDeepLinkAuth } from '@/hooks/useDeepLinkAuth';

export function AuthDeepLinkWrapper({ children }: { children: React.ReactNode }) {
  useDeepLinkAuth();
  return <>{children}</>;
}