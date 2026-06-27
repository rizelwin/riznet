'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { checkIsAdminClient, type AuthState } from '@/lib/auth/client-auth';

export function useAuth(): AuthState & { refresh: () => Promise<void> } {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAdmin: false,
    isLoading: true,
    userName: '',
    userEmail: '',
    avatarUrl: '',
  });

  const refresh = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));
      
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setState({
          user: null,
          isAdmin: false,
          isLoading: false,
          userName: '',
          userEmail: '',
          avatarUrl: '',
        });
        return;
      }
      
      const isAdmin = await checkIsAdminClient(user);
      
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, avatar_url')
        .eq('id', user.id)
        .maybeSingle();
      
      setState({
        user,
        isAdmin,
        isLoading: false,
        userName: profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
        userEmail: user.email || '',
        avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url || '',
      });
    } catch (error) {
      console.error('[useAuth] Error:', error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  }, []);

  useEffect(() => {
    refresh();
    
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        setState({
          user: null,
          isAdmin: false,
          isLoading: false,
          userName: '',
          userEmail: '',
          avatarUrl: '',
        });
      } else if (event === 'SIGNED_IN' && session?.user) {
        refresh();
      }
    });
    
    return () => {
      subscription.unsubscribe();
    };
  }, [refresh]);

  return { ...state, refresh };
}