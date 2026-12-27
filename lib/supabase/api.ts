// lib/supabase/api.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';

export const createApiSupabaseClient = (request: NextRequest) => {
  let response = NextResponse.next();

  const getAll = () => {
    return request.cookies.getAll();
  };

  const setAll = (
    cookiesToSet: {
      name: string;
      value: string;
      options: CookieOptions;
    }[]
  ) => {
    cookiesToSet.forEach(({ name, value, options }) => {
      request.cookies.set(name, value);
      
      response.cookies.set({
        name,
        value,
        ...options,
      });
    });
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll,
      setAll,
    },
  });

  return { supabase, response };
};