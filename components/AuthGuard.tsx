'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2 } from 'lucide-react';

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];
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
  const [status, setStatus] = useState<'loading' | 'authorized' | 'unauthorized'>('loading');
  const supabase = createClient();

  useEffect(() => {
    async function checkAuth() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          router.replace(`/login?next=${encodeURIComponent(pathname)}`);
          setStatus('unauthorized');
          return;
        }

        if (requireAdmin) {
          const isAdminEmail = ADMIN_EMAILS.includes(user.email?.toLowerCase() || '');
          
          if (isAdminEmail) {
            setStatus('authorized');
            return;
          }

          const { data: profile } = await supabase
            .from('profiles')
            .select('role, is_admin')
            .eq('id', user.id)
            .single();

          const isUserAdmin = 
            profile?.role === 'admin' || 
            profile?.role === 'super_admin' ||
            profile?.is_admin === true;

          if (isUserAdmin) {
            setStatus('authorized');
          } else {
            router.replace('/dashboard?error=forbidden');
            setStatus('unauthorized');
          }
        } else {
          setStatus('authorized');
        }
      } catch (error) {
        console.error('AuthGuard error:', error);
        router.replace('/login');
        setStatus('unauthorized');
      }
    }

    checkAuth();
  }, [supabase, router, pathname, requireAdmin]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto" />
          <p className="text-sm font-medium text-slate-900 dark:text-white">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthorized') {
    return null;
  }

  return <>{children}</>;
}