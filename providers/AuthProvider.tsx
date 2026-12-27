'use client';

import { createContext, useContext, useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User, Session, AuthChangeEvent } from '@supabase/supabase-js';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { isDevMode, getDevUser, getDevProfile } from '@/lib/dev-mode';
import type { UserProfile, AuthProvider as AuthProviderType } from '@/types/profile';
import { toast } from 'sonner';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isOAuthUser: boolean;
  authProvider: AuthProviderType | null;
  sessionExpiresAt: number | null;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<UserProfile | null>;
  syncAvatarFromProvider: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  profile: null,
  loading: true,
  error: null,
  isAdmin: false,
  isSuperAdmin: false,
  isOAuthUser: false,
  authProvider: null,
  sessionExpiresAt: null,
  signOut: async () => {},
  refreshProfile: async () => {},
  updateProfile: async () => null,
  syncAvatarFromProvider: async () => {},
});

const ADMIN_EMAILS = ['rizelwinhaner@gmail.com'];
const SESSION_REFRESH_THRESHOLD = 300;

function detectAuthProvider(user: User | null): AuthProviderType {
  if (!user?.identities || user.identities.length === 0) {
    return 'email';
  }

  const identity = user.identities[0];
  const provider = identity.provider as AuthProviderType;

  if (['google', 'facebook', 'github', 'apple'].includes(provider)) {
    return provider;
  }

  return 'email';
}

function extractAvatarFromIdentities(user: User | null): {
  avatarUrl: string | null;
  provider: AuthProviderType;
  fullName: string | null;
} {
  if (!user?.identities || user.identities.length === 0) {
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [sessionExpiresAt, setSessionExpiresAt] = useState<number | null>(null);

  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const mountedRef = useRef(true);
  const profileChannelRef = useRef<any>(null);
  const refreshTimerRef = useRef<NodeJS.Timeout | null>(null);

  const getSupabase = useCallback(() => {
    if (!supabaseRef.current) {
      supabaseRef.current = createClient();
    }
    return supabaseRef.current;
  }, []);

  const authProvider = useMemo(() => {
    return detectAuthProvider(user);
  }, [user]);

  const isOAuthUser = useMemo(() => {
    return authProvider !== 'email';
  }, [authProvider]);

  const fetchProfile = useCallback(async (userId: string): Promise<UserProfile | null> => {
    try {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('[AuthProvider] Profile fetch error:', error);
        return null;
      }

      return data as UserProfile | null;
    } catch (err) {
      console.error('[AuthProvider] Profile fetch exception:', err);
      return null;
    }
  }, [getSupabase]);

  const checkAdminStatus = useCallback((currentUser: User | null, userProfile: UserProfile | null): { isAdmin: boolean; isSuperAdmin: boolean } => {
    if (!currentUser) return { isAdmin: false, isSuperAdmin: false };

    const email = currentUser.email?.toLowerCase();
    if (email && ADMIN_EMAILS.includes(email)) {
      return { isAdmin: true, isSuperAdmin: true };
    }

    if (userProfile?.role === 'super_admin') {
      return { isAdmin: true, isSuperAdmin: true };
    }

    if (userProfile?.role === 'admin') {
      return { isAdmin: true, isSuperAdmin: false };
    }

    return { isAdmin: false, isSuperAdmin: false };
  }, []);

  const syncAvatarFromProvider = useCallback(async () => {
    if (!user) return;

    try {
      const supabase = getSupabase();
      const { avatarUrl, provider, fullName } = extractAvatarFromIdentities(user);

      if (!avatarUrl) {
        console.log('[AuthProvider] No provider avatar found');
        return;
      }

      const currentProfile = profile;
      const shouldUpdate = !currentProfile?.avatar_url || 
                          currentProfile.avatar_url === currentProfile.provider_avatar_url;

      if (!shouldUpdate) {
        console.log('[AuthProvider] User has custom avatar, skipping sync');
        return;
      }

      const { error: updateError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          email: user.email,
          full_name: fullName || currentProfile?.full_name || user.user_metadata?.full_name,
          avatar_url: avatarUrl,
          provider_avatar_url: avatarUrl,
          auth_provider: provider,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (updateError) {
        console.error('[AuthProvider] Avatar sync error:', updateError);
        throw updateError;
      }

      console.log('[AuthProvider] ✅ Avatar synced from provider:', provider);

      if (mountedRef.current) {
        setProfile(prev => prev ? {
          ...prev,
          avatar_url: avatarUrl,
          provider_avatar_url: avatarUrl,
          auth_provider: provider,
        } : null);
      }
    } catch (err) {
      console.error('[AuthProvider] Avatar sync failed:', err);
    }
  }, [user, profile, getSupabase]);

  const updateProfile = useCallback(async (data: Partial<UserProfile>): Promise<UserProfile | null> => {
    if (!user) {
      throw new Error('Not authenticated');
    }

    try {
      const supabase = getSupabase();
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

      return updatedProfile;
    } catch (err: any) {
      console.error('[AuthProvider] Update profile error:', err);
      throw err;
    }
  }, [user, getSupabase]);

  useEffect(() => {
    if (!isDevMode()) return;

    const devUser = getDevUser();
    const devProfile = getDevProfile();
    const now = new Date().toISOString();

    const fakeUser = {
      id: devUser.id,
      app_metadata: {
        provider: 'email',
        providers: ['email'],
      },
      user_metadata: {
        full_name: devUser.full_name,
        name: devUser.full_name,
        role: devUser.role,
        is_admin: devUser.is_admin,
        email: devUser.email,
        avatar_url: devUser.avatar_url,
      },
      aud: 'authenticated',
      confirmation_sent_at: now,
      created_at: now,
      updated_at: now,
      email: devUser.email,
      email_confirmed_at: now,
      phone: devUser.phone || '',
      role: devUser.role,
      last_sign_in_at: now,
      identities: [],
      factors: [],
    } as User;

    const fakeSession = {
      access_token: 'dev-mode-fake-access-token-12345',
      refresh_token: 'dev-mode-fake-refresh-token-67890',
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      token_type: 'bearer',
      provider_token: null,
      provider_refresh_token: null,
      user: fakeUser,
    } as Session;

    setUser(fakeUser);
    setSession(fakeSession);
    
    setProfile({
      id: devProfile.id,
      email: devProfile.email,
      full_name: devProfile.full_name,
      username: null,
      avatar_url: devProfile.avatar_url || null,
      provider_avatar_url: devProfile.avatar_url || null,
      auth_provider: 'email',
      role: devProfile.role as any,
      phone: devProfile.phone || null,
      two_factor_enabled: true,
      is_active: true,
      created_at: now,
      updated_at: now,
    } as UserProfile);
    
    setIsAdmin(true);
    setIsSuperAdmin(true);
    setSessionExpiresAt(fakeSession.expires_at ?? null);
    setLoading(false);

    console.log('%c[AuthProvider] 🔧 DEV MODE ACTIVE', 'color: #f59e0b; font-weight: bold; font-size: 14px;');
    console.log('%c[AuthProvider] ⚡ Auto-logged in as admin', 'color: #10b981;');
    console.log('%c[AuthProvider] 👤 User:', 'color: #3b82f6;', fakeUser.email);
    console.log('%c[AuthProvider] 👑 Role:', 'color: #a855f7;', devUser.role);
  }, []);

  useEffect(() => {
    if (isDevMode()) return;

    mountedRef.current = true;
    const supabase = getSupabase();

    const initializeAuth = async () => {
      try {
        setError(null);
        const { data: { session: currentSession }, error } = await supabase.auth.getSession();

        if (error) {
          console.error('[AuthProvider] Get session error:', error);
          setError(error.message);
        }

        if (!mountedRef.current) return;

        if (currentSession?.user) {
          setSession(currentSession);
          setUser(currentSession.user);
          setSessionExpiresAt(currentSession.expires_at ?? null);

          const profileData = await fetchProfile(currentSession.user.id);

          if (!mountedRef.current) return;

          const { avatarUrl, provider, fullName } = extractAvatarFromIdentities(currentSession.user);

          if (profileData) {
            const shouldSyncAvatar = !profileData.avatar_url && avatarUrl;

            if (shouldSyncAvatar) {
              try {
                await supabase
                  .from('profiles')
                  .update({
                    avatar_url: avatarUrl,
                    provider_avatar_url: avatarUrl,
                    auth_provider: provider,
                    updated_at: new Date().toISOString(),
                  })
                  .eq('id', currentSession.user.id);

                console.log('[AuthProvider] ✅ Auto-synced avatar from provider');

                profileData.avatar_url = avatarUrl;
                profileData.provider_avatar_url = avatarUrl;
                profileData.auth_provider = provider;
              } catch (syncErr) {
                console.warn('[AuthProvider] Auto-sync avatar failed:', syncErr);
              }
            }
          } else {
            const newProfile: Partial<UserProfile> = {
              id: currentSession.user.id,
              email: currentSession.user.email || '',
              full_name: fullName || currentSession.user.user_metadata?.full_name || null,
              avatar_url: avatarUrl,
              provider_avatar_url: avatarUrl,
              auth_provider: provider,
              role: 'user',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            };

            try {
              await supabase.from('profiles').insert(newProfile);
              console.log('[AuthProvider] ✅ Created new profile');
            } catch (insertErr) {
              console.warn('[AuthProvider] Profile creation failed:', insertErr);
            }
          }

          setProfile(profileData);
          const { isAdmin: adminStatus, isSuperAdmin: superAdminStatus } = checkAdminStatus(currentSession.user, profileData);
          setIsAdmin(adminStatus);
          setIsSuperAdmin(superAdminStatus);
        }

        if (mountedRef.current) {
          setLoading(false);
        }
      } catch (err: any) {
        console.error('[AuthProvider] Init error:', err);
        if (mountedRef.current) {
          setError(err.message || 'Failed to initialize auth');
          setLoading(false);
        }
      }
    };

    initializeAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: AuthChangeEvent, newSession: Session | null) => {
        if (!mountedRef.current) return;

        console.log('[AuthProvider] 🔔 Auth state changed:', event);

        setSession(newSession);
        setUser(newSession?.user ?? null);
        setSessionExpiresAt(newSession?.expires_at ?? null);

        if (newSession?.user) {
          const profileData = await fetchProfile(newSession.user.id);

          if (!mountedRef.current) return;

          const { avatarUrl, provider, fullName } = extractAvatarFromIdentities(newSession.user);

          if (profileData && !profileData.avatar_url && avatarUrl) {
            try {
              await getSupabase()
                .from('profiles')
                .update({
                  avatar_url: avatarUrl,
                  provider_avatar_url: avatarUrl,
                  auth_provider: provider,
                  updated_at: new Date().toISOString(),
                })
                .eq('id', newSession.user.id);

              profileData.avatar_url = avatarUrl;
              profileData.provider_avatar_url = avatarUrl;
              profileData.auth_provider = provider;
            } catch (syncErr) {
              console.warn('[AuthProvider] Avatar sync on auth change failed:', syncErr);
            }
          }

          setProfile(profileData);
          const { isAdmin: adminStatus, isSuperAdmin: superAdminStatus } = checkAdminStatus(newSession.user, profileData);
          setIsAdmin(adminStatus);
          setIsSuperAdmin(superAdminStatus);

          if (event === 'SIGNED_IN') {
            toast.success('Login berhasil!', {
              description: `Selamat datang, ${profileData?.full_name || newSession.user.email}`,
              duration: 3000,
            });
          }
        } else {
          setProfile(null);
          setIsAdmin(false);
          setIsSuperAdmin(false);

          if (event === 'SIGNED_OUT') {
            toast.info('Anda telah logout', {
              description: 'Sampai jumpa lagi!',
              duration: 2000,
            });
          }
        }

        if (mountedRef.current) {
          setLoading(false);
        }
      }
    );

    return () => {
      mountedRef.current = false;
      subscription.unsubscribe();
    };
  }, [getSupabase, fetchProfile, checkAdminStatus]);

  useEffect(() => {
    if (isDevMode() || !user) return;

    const supabase = getSupabase();

    const channel = supabase
      .channel(`profile-changes-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'profiles',
          filter: `id=eq.${user.id}`,
        },
        (payload) => {
          console.log('[AuthProvider] 🔄 Profile updated via realtime:', payload);
          
          if (mountedRef.current) {
            setProfile(prev => prev ? { ...prev, ...payload.new } : payload.new as UserProfile);
          }
        }
      )
      .subscribe((status) => {
        console.log('[AuthProvider] Realtime channel status:', status);
      });

    profileChannelRef.current = channel;

    return () => {
      if (profileChannelRef.current) {
        supabase.removeChannel(profileChannelRef.current);
      }
    };
  }, [user, getSupabase]);

  useEffect(() => {
    if (isDevMode() || !session) return;

    const checkSessionExpiry = () => {
      if (!session?.expires_at) return;

      const now = Math.floor(Date.now() / 1000);
      const timeUntilExpiry = session.expires_at - now;

      if (timeUntilExpiry < SESSION_REFRESH_THRESHOLD && timeUntilExpiry > 0) {
        console.log('[AuthProvider] ⚠️ Session expiring soon, refreshing...');
        
        const supabase = getSupabase();
        supabase.auth.refreshSession().catch(err => {
          console.error('[AuthProvider] Session refresh failed:', err);
        });
      }
    };

    checkSessionExpiry();

    refreshTimerRef.current = setInterval(checkSessionExpiry, 60000);

    return () => {
      if (refreshTimerRef.current) {
        clearInterval(refreshTimerRef.current);
      }
    };
  }, [session, getSupabase]);

  useEffect(() => {
    if (isDevMode()) return;

    const isNative = typeof Capacitor !== 'undefined' && Capacitor.isNativePlatform();

    if (!isNative) return;

    const supabase = getSupabase();

    const handleDeepLink = async ({ url }: { url: string }) => {
      console.log('[AuthProvider] 📱 Deep link received:', url);

      if (url.includes('riznet://auth/callback') || url.includes('/auth/callback')) {
        try {
          const urlObj = new URL(url);
          const hash = urlObj.hash.substring(1);
          const params = new URLSearchParams(hash);

          const accessToken = params.get('access_token');
          const refreshToken = params.get('refresh_token');

          if (accessToken && refreshToken) {
            const { data, error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });

            if (error) {
              console.error('[AuthProvider] Deep link setSession error:', error);
              setError(error.message);
              toast.error('Login gagal', {
                description: error.message,
              });
              return;
            }

            if (data.session) {
              setSession(data.session);
              setUser(data.session.user);
              setSessionExpiresAt(data.session.expires_at ?? null);

              const profileData = await fetchProfile(data.session.user.id);
              setProfile(profileData);
              
              const { isAdmin: adminStatus, isSuperAdmin: superAdminStatus } = checkAdminStatus(data.session.user, profileData);
              setIsAdmin(adminStatus);
              setIsSuperAdmin(superAdminStatus);

              toast.success('Login berhasil!', {
                description: 'Selamat datang kembali',
              });
            }
          }
        } catch (err: any) {
          console.error('[AuthProvider] Deep link handling error:', err);
          setError(err.message || 'Failed to handle deep link');
          toast.error('Login gagal', {
            description: err.message || 'Terjadi kesalahan',
          });
        }
      }
    };

    CapApp.addListener('appUrlOpen', handleDeepLink);

    return () => {
      CapApp.removeAllListeners();
    };
  }, [getSupabase, fetchProfile, checkAdminStatus]);

  const refreshProfile = useCallback(async () => {
    if (isDevMode()) return;
    if (!user) return;

    try {
      setError(null);
      const profileData = await fetchProfile(user.id);
      
      if (mountedRef.current) {
        setProfile(profileData);
        const { isAdmin: adminStatus, isSuperAdmin: superAdminStatus } = checkAdminStatus(user, profileData);
        setIsAdmin(adminStatus);
        setIsSuperAdmin(superAdminStatus);
      }
    } catch (err: any) {
      console.error('[AuthProvider] Refresh profile error:', err);
      setError(err.message || 'Failed to refresh profile');
      throw err;
    }
  }, [user, fetchProfile, checkAdminStatus]);

  const signOut = useCallback(async () => {
    if (isDevMode()) {
      console.log('[AuthProvider] ⚡ DEV MODE - Sign out disabled');
      toast.info('Dev mode - sign out bypassed');
      return;
    }

    try {
      setError(null);
      const supabase = getSupabase();
      const { error } = await supabase.auth.signOut();
      
      if (error) throw error;
      
      if (mountedRef.current) {
        setUser(null);
        setSession(null);
        setProfile(null);
        setIsAdmin(false);
        setIsSuperAdmin(false);
        setSessionExpiresAt(null);
      }
    } catch (err: any) {
      console.error('[AuthProvider] Sign out error:', err);
      setError(err.message || 'Failed to sign out');
      toast.error('Logout gagal', {
        description: err.message || 'Silakan coba lagi',
      });
      throw err;
    }
  }, [getSupabase]);

  const value = useMemo(() => ({
    user,
    session,
    profile,
    loading,
    error,
    isAdmin,
    isSuperAdmin,
    isOAuthUser,
    authProvider,
    sessionExpiresAt,
    signOut,
    refreshProfile,
    updateProfile,
    syncAvatarFromProvider,
  }), [
    user,
    session,
    profile,
    loading,
    error,
    isAdmin,
    isSuperAdmin,
    isOAuthUser,
    authProvider,
    sessionExpiresAt,
    signOut,
    refreshProfile,
    updateProfile,
    syncAvatarFromProvider,
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};