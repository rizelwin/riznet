"use client";

import { useAppPermissions } from '@/hooks/useAppPermissions';

export function ClientPermissionsWrapper({ children }: { children: React.ReactNode }) {
  const { permissionsChecked } = useAppPermissions();

  if (!permissionsChecked) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
          <p className="text-sm text-gray-400">Please Wait...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}