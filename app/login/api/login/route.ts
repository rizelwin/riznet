import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

type OAuthProvider = 'google' | 'github' | 'facebook' | 'apple' | 'discord';

const ALLOWED_PROVIDERS: OAuthProvider[] = ['google', 'github', 'facebook', 'apple', 'discord'];

const ALLOWED_REDIRECT_PATHS = [
  '/dashboard',
  '/admin/dashboard',
  '/admin',
  '/settings',
  '/',
];

function isValidRedirectPath(path: string): boolean {
  if (!path.startsWith('/')) return false;
  if (path.includes('..')) return false;
  if (path.includes('//')) return false;
  
  return ALLOWED_REDIRECT_PATHS.includes(path) || 
         path.startsWith('/artikel/') ||
         path.startsWith('/blog/');
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const origin = request.nextUrl.origin;
  
  try {
    const providerParam = requestUrl.searchParams.get('provider') || 'google';
    const provider = providerParam.toLowerCase() as OAuthProvider;
    
    if (!ALLOWED_PROVIDERS.includes(provider)) {
      console.error(`❌ Invalid OAuth provider: ${providerParam}`);
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent('Provider tidak didukung')}`
      );
    }

    const nextParam = requestUrl.searchParams.get('next') || '/dashboard';
    const next = decodeURIComponent(nextParam);
    
    if (!isValidRedirectPath(next)) {
      console.error(`❌ Invalid redirect path: ${next}`);
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent('Invalid redirect path')}`
      );
    }

    console.log(`🔐 Initiating OAuth login with ${provider}, redirect to: ${next}`);


    let supabaseResponse = NextResponse.next();

  
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            console.log('[Login] 🍪 Setting cookies:', cookiesToSet.map(c => c.name));
            
            cookiesToSet.forEach(({ name, value, options }) => {
            
              request.cookies.set(name, value);
              
              
              supabaseResponse.cookies.set(name, value, {
                ...options,
                path: '/',
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production',
                domain: process.env.NODE_ENV === 'production' && request.nextUrl.hostname.includes('riznetofficial.com')
                  ? '.riznetofficial.com'
                  : undefined,
                httpOnly: false,
                maxAge: options.maxAge || 60 * 60 * 24 * 7,
              });
            });
            
            console.log('[Login] ✅ Cookies set successfully');
          },
        },
      }
    );

    const redirectTo = `${origin}/login/api/callback?next=${encodeURIComponent(next)}`;

    console.log('[Login] 🔑 Initiating OAuth with redirect:', redirectTo);

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });

    if (error) {
      console.error('❌ OAuth initiation error:', error);
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent(error.message || 'OAuth failed')}`
      );
    }

    if (!data?.url) {
      console.error('❌ No redirect URL returned from OAuth');
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent('OAuth configuration error')}`
      );
    }

    console.log(`✅ OAuth redirect URL generated for ${provider}`);
    console.log(`🎯 Redirecting to: ${data.url}`);
    
    return supabaseResponse;
    
  } catch (error: any) {
    console.error('❌ Unexpected error in OAuth route:', error);
    
    return NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(error.message || 'Authentication failed')}`
    );
  }
}