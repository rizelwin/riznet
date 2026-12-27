"use client";

import { useDeepLinkAuth } from '@/hooks/useDeepLinkAuth';

export function AuthClientWrapper({ children }: { children: React.ReactNode }) {
  useDeepLinkAuth();
  
  return <>{children}</>;
}