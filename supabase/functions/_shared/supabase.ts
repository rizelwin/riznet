import { createClient } from '@supabase/supabase-js';

export function createUserClient(req: Request) {
  const authHeader = req.headers.get('Authorization');
  
  return createClient(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_ANON_KEY ?? '',
    {
      global: {
        headers: { Authorization: authHeader || '' },
      },
    }
  );
}

export function createAdminClient() {
  return createClient(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
  );
}