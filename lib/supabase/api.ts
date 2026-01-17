// lib/supabase/api.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { type NextRequest } from 'next/server';

export const createApiSupabaseClient = (request: NextRequest) => {
  const getAll = () => {
    return request.cookies.getAll().map(cookie => ({
      name: cookie.name,
      value: cookie.value,
    }));
  };

  const setAll = (
    cookiesToSet: {
      name: string;
      value: string;
      options: CookieOptions;
    }[]
  ) => {

  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll,
      setAll,
    },
  });
};