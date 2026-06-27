'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2, AlertCircle } from 'lucide-react';
import { AdminSettingsClient } from './AdminSettingsClient';

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

export function AdminSettingsPageClient() {
  const router = useRouter();
  const supabase = createClient();
  
  const [status, setStatus] = useState<'loading' | 'authorized' | 'unauthorized'>('loading');
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [workspace, setWorkspace] = useState<any>(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        
        if (!authUser) {
          router.replace('/login?redirect=/dashboard/settings');
          setStatus('unauthorized');
          return;
        }

        setUser(authUser);

        const isAdminByEmail = ADMIN_EMAILS.includes(authUser.email?.toLowerCase() || '');

        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle();

        setProfile(profileData);

        const isUserAdmin = 
          isAdminByEmail ||
          profileData?.role === 'admin' || 
          profileData?.role === 'super_admin' ||
          profileData?.is_admin === true;

        if (!isUserAdmin) {
          router.replace('/dashboard');
          setStatus('unauthorized');
          return;
        }

        if (profileData?.workspace_id) {
          const { data: workspaceData } = await supabase
            .from('workspaces')
            .select('*')
            .eq('id', profileData.workspace_id)
            .maybeSingle();
          setWorkspace(workspaceData);
        }

        setStatus('authorized');
      } catch (error) {
        console.error('[AdminSettingsPageClient] Error:', error);
        router.replace('/login?error=session_error');
        setStatus('unauthorized');
      }
    }

    fetchAll();
  }, [supabase, router]);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl animate-pulse" />
            <Loader2 className="relative w-12 h-12 animate-spin text-blue-500 mx-auto" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Loading Settings</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Preparing your workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'unauthorized') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4 max-w-md px-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">Access Denied</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              You do not have permission to access this page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <AdminSettingsClient user={user} profile={profile} workspace={workspace} />;
}