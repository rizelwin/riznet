'use client';

import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          if (typeof document === 'undefined') return [];

          return document.cookie.split(';').map(cookie => {
            const [name, ...valueParts] = cookie.trim().split('=');
            const value = valueParts.join('='); // Handle value yang mengandung '='
            return { name, value };
          }).filter(c => c.name); // Filter out empty names
        },
        setAll(cookiesToSet) {
          if (typeof document === 'undefined') return;
          
          console.log('[Client] 🍪 Setting', cookiesToSet.length, 'cookies');
          
          cookiesToSet.forEach(({ name, value, options }) => {
            let cookieString = `${name}=${value}; path=${options.path || '/'}`;
            
            if (options.maxAge) {
              cookieString += `; Max-Age=${options.maxAge}`;
            }
            
            if (options.sameSite) {
              cookieString += `; SameSite=${options.sameSite}`;
            }
            
            if (options.secure) {
              cookieString += '; Secure';
            }
            
            
            console.log(`[Client] Setting cookie: ${name}`);
            document.cookie = cookieString;
          });
          
          console.log('[Client] Cookies set successfully');
        },
      },
    }
  );
}

export const supabaseBrowser = createClient();
export const getSupabaseBrowserClient = () => supabaseBrowser;