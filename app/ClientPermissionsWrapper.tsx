"use client";

import { useAppPermissions } from '@/hooks/useAppPermissions';

export function ClientPermissionsWrapper({ children }: { children: React.ReactNode }) {
  useAppPermissions();

  return <>{children}</>;
}
