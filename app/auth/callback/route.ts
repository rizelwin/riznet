import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

function isValidRedirectPath(path: string): boolean {
  if (!path) return false;
  if (!path.startsWith('/')) return false;
  if (path.includes('//')) return false;
  if (path.includes('\\')) return false;
  if (path.includes('@')) return false;
  const lowerPath = path.toLowerCase();
  if (lowerPath.includes('javascript:') || lowerPath.includes('data:')) return false;
  return true;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const nextRaw = searchParams.get('next') ?? '/dashboard';
  const error = searchParams.get('error');

  const next = isValidRedirectPath(nextRaw) ? nextRaw : '/dashboard';

  if (error) {
    console.error('[OAuth Callback]  Error from provider:', error);
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error)}`);
  }

  if (!code) {
    console.error('[OAuth Callback]  No code provided');
    return NextResponse.redirect(`${origin}/login?error=invalid_callback`);
  }

  try {
    const supabase = await createClient();
    
    const { data: sessionData, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
    
    if (exchangeError) {
      console.error('[OAuth Callback]  Exchange error:', exchangeError.message);
      return NextResponse.redirect(`${origin}/login?error=auth_failed&details=${encodeURIComponent(exchangeError.message)}`);
    }

    if (!sessionData?.user) {
      console.error('[OAuth Callback]  No user in session');
      return NextResponse.redirect(`${origin}/login?error=no_user`);
    }

    const user = sessionData.user;

    try {
      const identities = user.identities || [];
      let providerAvatarUrl: string | null = null;
      let detectedProvider: string = 'email';
      let fullName: string | null = null;
      let providerId: string | null = null;

      for (const identity of identities) {
        const identityData = identity.identity_data as any;
        
        if (identity.provider === 'google') {
          providerAvatarUrl = identityData?.picture || identityData?.avatar_url || null;
          detectedProvider = 'google';
          fullName = identityData?.full_name || identityData?.name || null;
          providerId = identityData?.provider_id || identity.id;
          break;
        }
        
        if (identity.provider === 'facebook') {
          providerAvatarUrl = identityData?.picture || identityData?.avatar_url || null;
          detectedProvider = 'facebook';
          fullName = identityData?.full_name || identityData?.name || null;
          providerId = identityData?.provider_id || identity.id;
          break;
        }
        
        if (identity.provider === 'github') {
          providerAvatarUrl = identityData?.avatar_url || identityData?.picture || null;
          detectedProvider = 'github';
          fullName = identityData?.full_name || identityData?.name || null;
          providerId = identityData?.provider_id || identity.id;
          break;
        }
        
        if (identity.provider === 'apple') {
          detectedProvider = 'apple';
          fullName = identityData?.full_name || identityData?.name || null;
          providerId = identityData?.provider_id || identity.id;
          break;
        }
      }

      if (!fullName) {
        fullName = user.user_metadata?.full_name || 
                   user.user_metadata?.name || 
                   user.email?.split('@')[0] || 
                   'User';
      }

      const isAdminEmail = user.email?.toLowerCase() === 'rizelwinhaner@gmail.com';

      const profileData = {
        email: user.email,
        full_name: fullName,
        avatar_url: providerAvatarUrl,
        provider_avatar_url: providerAvatarUrl,
        auth_provider: detectedProvider,
        provider: detectedProvider,
        provider_id: providerId,
        last_login_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id, role')
        .eq('id', user.id)
        .maybeSingle();

      if (existingProfile) {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            email: profileData.email,
            full_name: profileData.full_name,
            avatar_url: profileData.avatar_url,
            provider_avatar_url: profileData.provider_avatar_url,
            auth_provider: profileData.auth_provider,
            last_login_at: profileData.last_login_at,
            updated_at: profileData.updated_at,
          })
          .eq('id', user.id);
        
        if (updateError) {
          console.error('[OAuth Callback]  Profile update error:', updateError.message);
        } else {
          console.log('[OAuth Callback]  Profile updated:', {
            userId: user.id,
            provider: detectedProvider,
            hasAvatar: !!providerAvatarUrl,
            currentRole: existingProfile.role,
          });
        }
      } else {
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            email: profileData.email,
            full_name: profileData.full_name,
            avatar_url: profileData.avatar_url,
            provider_avatar_url: profileData.provider_avatar_url,
            auth_provider: profileData.auth_provider,
            provider: profileData.provider,
            provider_id: profileData.provider_id,
            last_login_at: profileData.last_login_at,
            updated_at: profileData.updated_at,
            username: null,
            role: isAdminEmail ? 'admin' : 'user',
            is_active: true,
            created_at: new Date().toISOString(),
          });
        
        if (insertError) {
          console.error('[OAuth Callback]  Profile insert error:', insertError.message);
        } else {
          console.log('[OAuth Callback]  Profile created:', {
            userId: user.id,
            provider: detectedProvider,
            role: isAdminEmail ? 'admin' : 'user',
          });
        }
      }

    } catch (profileErr) {
      console.error('[OAuth Callback] ❌ Profile sync error:', profileErr);
    }

    return NextResponse.redirect(`${origin}${next}`);

  } catch (err) {
    console.error('[OAuth Callback] ❌ Unexpected error:', err);
    return NextResponse.redirect(`${origin}/login?error=unexpected_error`);
  }
}