// lib/supabase/client.ts
'use client';

import { createBrowserClient } from '@supabase/ssr';

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const createClient = () => supabase;
export const supabaseBrowser = supabase;
export const getSupabaseBrowserClient = () => supabase;