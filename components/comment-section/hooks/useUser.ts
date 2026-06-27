'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { UserInfo } from '@/components/comment-section/types';

export function useUser() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminName, setAdminName] = useState('Admin');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user: authUser } } = await supabase.auth.getUser();

        if (!authUser) {
          setUser(null);
          setIsAdmin(false);
          setIsLoading(false);
          return;
        }

        // Fetch profile
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('id, name, full_name, email, avatar_url, role, is_admin')
          .eq('id', authUser.id)
          .single();

        if (error) {
          console.error('Error fetching profile:', error);
          setIsLoading(false);
          return;
        }

        const userInfo: UserInfo = {
          id: authUser.id,
          name: profile?.full_name || profile?.name || authUser.email?.split('@')[0] || 'User',
          email: authUser.email || '',
          avatar: profile?.avatar_url || null,
        };

        setUser(userInfo);

        // Check admin status - MULTIPLE WAYS
        const adminEmails = ['rizelwinhaner@gmail.com']; // Tambahkan email admin lain
        const isAdminByEmail = adminEmails.includes(authUser.email?.toLowerCase() || '');
        const isAdminByRole = profile?.role === 'admin' || profile?.role === 'super_admin';
        const isAdminByFlag = profile?.is_admin === true;

        const isAdminUser = isAdminByEmail || isAdminByRole || isAdminByFlag;
        
        setIsAdmin(isAdminUser);
        
        if (isAdminUser) {
          setAdminName(profile?.full_name || profile?.name || 'Admin');
        }

      } catch (error) {
        console.error('Error in useUser:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkUser();

    // Subscribe to auth changes
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      checkUser();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return { user, isAdmin, isLoading, adminName };
}