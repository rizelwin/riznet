'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { isDevMode, getDevUser, getDevProfile } from '@/lib/dev-mode';
import type { User, Session, AuthChangeEvent } from '@supabase/supabase-js';

export type UserRole = 'admin' | 'super_admin' | 'user';
export type AuthProvider = 'email' | 'google' | 'facebook' | 'github' | 'apple';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  provider_avatar_url?: string | null;
  auth_provider?: AuthProvider | null;
  role: UserRole;
  phone?: string | null;
  birth_date?: string | null;
  two_factor_enabled?: boolean;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  [key: string]: any;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in: number;
  token_type: string;
  user: User;
}

interface UseAuthReturn {
  user: User | null;
  profile: Profile | null;
  session: AuthSession | null;
  loading: boolean;
  error: Error | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isOAuthUser: boolean;
  authProvider: AuthProvider | null;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<Profile>;
  syncAvatarFromProvider: () => Promise<void>;
}

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];

function normalizeRole(role: string | null | undefined): UserRole {
  if (!role) return 'user';
  
  const normalized = role.toLowerCase().trim();
  
  if (normalized === 'admin' || normalized === 'administrator') {
    return 'admin';
  }
  if (normalized === 'super_admin' || normalized === 'superadmin' || normalized === 'super admin') {
    return 'super_admin';
  }
  
  return 'user';
}

function detectAuthProvider(user: User): AuthProvider {
  if (!user.identities || user.identities.length === 0) {
    return 'email';
  }

  const identity = user.identities[0];
  const provider = identity.provider as AuthProvider;

  if (['google', 'facebook', 'github', 'apple'].includes(provider)) {
    return provider;
  }

  return 'email';
}

function extractAvatarFromIdentities(user: User): {
  avatarUrl: string | null;
  provider: AuthProvider;
  fullName: string | null;
} {
  if (!user.identities || user.identities.length === 0) {
    return {
      avatarUrl: null,
      provider: 'email',
      fullName: null,
    };
  }

  for (const identity of user.identities) {
    const identityData = identity.identity_data as any;
    
    if (identity.provider === 'google' && identityData?.picture) {
      return {
        avatarUrl: identityData.picture,
        provider: 'google',
        fullName: identityData.full_name || identityData.name || null,
      };
    }
    
    if (identity.provider === 'facebook' && identityData?.picture) {
      return {
        avatarUrl: identityData.picture,
        provider: 'facebook',
        fullName: identityData.full_name || identityData.name || null,
      };
    }
    
    if (identity.provider === 'github' && identityData?.avatar_url) {
      return {
        avatarUrl: identityData.avatar_url,
        provider: 'github',
        fullName: identityData.full_name || identityData.name || null,
      };
    }
    
    if (identity.provider === 'apple') {
      return {
        avatarUrl: null,
        provider: 'apple',
        fullName: identityData.full_name || identityData.name || null,
      };
    }
  }

  return {
    avatarUrl: null,
    provider: 'email',
    fullName: null,
  };
}

function createDevUserObject(): User {
  const devUser = getDevUser();
  
  return {
    id: devUser.id,
    aud: 'authenticated',
    role: 'authenticated',
    email: devUser.email,
    email_confirmed_at: devUser.created_at,
    phone: devUser.phone || undefined,
    confirmed_at: devUser.created_at,
    last_sign_in_at: devUser.created_at,
    app_metadata: {
      provider: 'email',
      providers: ['email'],
    },
    user_metadata: {
      full_name: devUser.full_name,
      avatar_url: devUser.avatar_url,
      phone: devUser.phone,
    },
    identities: [],
    factors: [],
    created_at: devUser.created_at,
    updated_at: devUser.created_at,
    is_anonymous: false,
  } as unknown as User;
}

function createDevProfileObject(): Profile {
  const devProfile = getDevProfile();
  return {
    id: devProfile.id,
    email: devProfile.email,
    full_name: devProfile.full_name,
    username: null,
    avatar_url: devProfile.avatar_url || null,
    provider_avatar_url: devProfile.avatar_url || null,
    auth_provider: 'email',
    role: devProfile.role as UserRole,
    phone: devProfile.phone,
    two_factor_enabled: true,
    is_active: true,
    created_at: devProfile.created_at,
    updated_at: devProfile.created_at,
  };
}

export function useAuth(): UseAuthReturn {
  const supabase = createClient();
  
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const syncAvatarFromProvider = useCallback(async () => {
    if (!user) return;

    try {
      const { avatarUrl, provider, fullName } = extractAvatarFromIdentities(user);

      if (!avatarUrl) {
        return;
      }

      const { error: updateError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          email: user.email,
          full_name: fullName || profile?.full_name || user.user_metadata?.full_name,
          avatar_url: avatarUrl,
          provider_avatar_url: avatarUrl,
          auth_provider: provider,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (updateError) {
        throw updateError;
      }

      if (mountedRef.current) {
        setProfile(prev => prev ? {
          ...prev,
          avatar_url: avatarUrl,
          provider_avatar_url: avatarUrl,
          auth_provider: provider,
        } : null);
      }

      toast.success('Avatar disinkronkan', {
        description: `Foto dari ${provider}`,
        duration: 3000,
      });
    } catch (err) {
      toast.error('Gagal sinkronisasi avatar');
      throw err;
    }
  }, [user, profile, supabase]);

  const fetchUserAndProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (isDevMode()) {
        const devUser = createDevUserObject();
        const devProfile = createDevProfileObject();
        
        if (mountedRef.current) {
          setUser(devUser);
          setProfile(devProfile);
          setSession(null);
        }
        return;
      }
      
      const { data: { user: supabaseUser }, error: authError } = 
        await supabase.auth.getUser();

      if (authError) throw authError;

      const { data: sessionData } = await supabase.auth.getSession();
      if (mountedRef.current && sessionData?.session) {
        setSession(sessionData.session as AuthSession);
      }

      if (supabaseUser) {
        if (mountedRef.current) {
          setUser(supabaseUser);
        }

        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', supabaseUser.id)
          .maybeSingle();

        if (profileError) {
          console.warn('[useAuth] Profile fetch error:', profileError);
        }

        const detectedProvider = detectAuthProvider(supabaseUser);
        const { avatarUrl, fullName } = extractAvatarFromIdentities(supabaseUser);

        if (profileData) {
          const email = supabaseUser.email?.toLowerCase() || '';
          const isAdminByEmail = ADMIN_EMAILS.includes(email);
          
          let role: UserRole = normalizeRole(profileData.role);
          
          if (isAdminByEmail && role === 'user') {
            role = 'admin';
          }

          const shouldSyncAvatar = !profileData.avatar_url && avatarUrl;

          if (shouldSyncAvatar) {
            try {
              await supabase
                .from('profiles')
                .update({
                  avatar_url: avatarUrl,
                  provider_avatar_url: avatarUrl,
                  auth_provider: detectedProvider,
                  updated_at: new Date().toISOString(),
                })
                .eq('id', supabaseUser.id);
            } catch (syncErr) {
              console.warn('[useAuth] Auto-sync avatar failed:', syncErr);
            }
          }
          
          if (mountedRef.current) {
            setProfile({
              ...profileData,
              avatar_url: shouldSyncAvatar ? avatarUrl : profileData.avatar_url,
              provider_avatar_url: shouldSyncAvatar ? avatarUrl : profileData.provider_avatar_url,
              auth_provider: profileData.auth_provider || detectedProvider,
              role,
            } as Profile);
          }
        } else {
          const email = supabaseUser.email?.toLowerCase() || '';
          const isAdminByEmail = ADMIN_EMAILS.includes(email);
          
          const newProfile: Profile = {
            id: supabaseUser.id,
            email: supabaseUser.email || '',
            full_name: fullName || supabaseUser.user_metadata?.full_name || null,
            username: null,
            avatar_url: avatarUrl,
            provider_avatar_url: avatarUrl,
            auth_provider: detectedProvider,
            role: isAdminByEmail ? 'admin' : 'user',
          };

          try {
            await supabase
              .from('profiles')
              .insert(newProfile);
          } catch (insertErr) {
            console.warn('[useAuth] Profile creation failed:', insertErr);
          }

          if (mountedRef.current) {
            setProfile(newProfile);
          }
        }
      } else {
        if (mountedRef.current) {
          setUser(null);
          setProfile(null);
          setSession(null);
        }
      }
    } catch (err) {
      console.error('[useAuth] Error:', err);
      if (mountedRef.current) {
        setError(err instanceof Error ? err : new Error('Failed to fetch user'));
        setUser(null);
        setProfile(null);
        setSession(null);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [supabase]);

  const refreshProfile = useCallback(async () => {
    try {
      await fetchUserAndProfile();
      toast.success('Profile refreshed');
    } catch (err) {
      toast.error('Failed to refresh profile');
      throw err;
    }
  }, [fetchUserAndProfile]);

  const updateProfile = useCallback(async (data: Partial<Profile>): Promise<Profile> => {
    if (!user) {
      throw new Error('Not authenticated');
    }

    try {
      const { data: updatedProfile, error } = await supabase
        .from('profiles')
        .update({
          ...data,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      if (mountedRef.current) {
        setProfile(prev => prev ? { ...prev, ...updatedProfile } : updatedProfile);
      }

      toast.success('Profile updated');
      return updatedProfile;
    } catch (err) {
      console.error('[useAuth] Update profile error:', err);
      toast.error('Failed to update profile');
      throw err;
    }
  }, [user, supabase]);

  const signOut = useCallback(async () => {
    if (isDevMode()) {
      toast.info('Dev mode - sign out bypassed');
      return;
    }

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      if (mountedRef.current) {
        setUser(null);
        setProfile(null);
        setSession(null);
      }
      
      toast.success('Logged out successfully', {
        description: 'See you again!',
      });
    } catch (err) {
      console.error('[useAuth] Sign out error:', err);
      toast.error('Failed to logout');
      throw err;
    }
  }, [supabase]);

  useEffect(() => {
    fetchUserAndProfile();

    if (isDevMode()) {
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        switch (event) {
          case 'SIGNED_IN':
            toast.success('Login berhasil!');
            await fetchUserAndProfile();
            break;

          case 'SIGNED_OUT':
            toast.info('Anda telah logout');
            if (mountedRef.current) {
              setUser(null);
              setProfile(null);
              setSession(null);
            }
            break;

          case 'TOKEN_REFRESHED':
            if (mountedRef.current && session) {
              setSession(session as AuthSession);
            }
            break;

          case 'USER_UPDATED':
            await fetchUserAndProfile();
            break;

          case 'PASSWORD_RECOVERY':
            toast.info('Password recovery initiated');
            break;
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, fetchUserAndProfile]);

  const email = user?.email?.toLowerCase() || '';
  const isAdmin = useMemo(() => {
    return ADMIN_EMAILS.includes(email) || 
           profile?.role === 'admin' || 
           profile?.role === 'super_admin';
  }, [email, profile?.role]);
    
  const isSuperAdmin = useMemo(() => {
    return profile?.role === 'super_admin';
  }, [profile?.role]);

  const isOAuthUser = useMemo(() => {
    if (!user) return false;
    const provider = detectAuthProvider(user);
    return provider !== 'email';
  }, [user]);

  const authProvider = useMemo(() => {
    if (!user) return null;
    return profile?.auth_provider || detectAuthProvider(user);
  }, [user, profile?.auth_provider]);

  return {
    user,
    profile,
    session,
    loading,
    error,
    isAuthenticated: !!user,
    isAdmin,
    isSuperAdmin,
    isOAuthUser,
    authProvider,
    signOut,
    refreshProfile,
    updateProfile,
    syncAvatarFromProvider,
  };
}