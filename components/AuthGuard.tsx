'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const ADMIN_ONLY_PATHS = [
  '/dashboard/users',
  '/dashboard/analytics',
  '/dashboard/activity',
  '/dashboard/comments',
  '/dashboard/database',
  '/dashboard/announcements',
  '/dashboard/feedback',
  '/dashboard/promos',
  '/dashboard/maintenance',
  '/dashboard/settings',
  '/dashboard/reviews',
  '/dashboard/notifications',
];

interface AuthGuardProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function AuthGuard({ children, requireAdmin = false }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAdmin, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }

    if (requireAdmin && !isAdmin) {
      router.replace('/dashboard?error=forbidden');
    }
  }, [user, isAdmin, loading, router, pathname, requireAdmin]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto" />
          <p className="text-sm font-medium text-slate-900 dark:text-white">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (requireAdmin && !isAdmin) {
    return null;
  }

  return <>{children}</>;
}