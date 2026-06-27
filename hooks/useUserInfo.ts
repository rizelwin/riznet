'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

interface UserInfo {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
}

export function useUserInfo(): UserInfo {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    user: null,
    isAdmin: false,
    isLoading: true,
  });

  useEffect(() => {
    const checkUser = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          setUserInfo({ user: null, isAdmin: false, isLoading: false });
          return;
        }

        const adminEmails = ['rizelwinhaner@gmail.com'];
        const isAdminByEmail = adminEmails.includes(user.email?.toLowerCase() || '');
        
        let isAdmin = isAdminByEmail;
        
        if (!isAdmin) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role, is_admin')
            .eq('id', user.id)
            .single();
          
          isAdmin = 
            profile?.role === 'admin' || 
            profile?.role === 'super_admin' || 
            profile?.is_admin === true;
        }

        setUserInfo({ user, isAdmin, isLoading: false });
      } catch (error) {
        console.error('Error checking user:', error);
        setUserInfo({ user: null, isAdmin: false, isLoading: false });
      }
    };

    checkUser();
  }, []);

  return userInfo;
}