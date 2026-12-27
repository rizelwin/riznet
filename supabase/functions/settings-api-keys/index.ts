import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';
import { logAudit } from '../_shared/audit.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    const admin = createAdminClient();

    if (req.method === 'GET') {
      const { data } = await admin
        .from('api_keys')
        .select('id, name, prefix, suffix, created_at')
        .eq('user_id', user.id)
        .eq('revoked', false);

      return new Response(
        JSON.stringify({ keys: data || [] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const { name } = body;

      if (!name) throw new Error('Name required');

      const key = 'rz_live_' + Array.from(crypto.getRandomValues(new Uint8Array(24)))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

      const prefix = key.substring(0, 12);
      const suffix = key.substring(key.length - 4);

      const { data } = await admin
        .from('api_keys')
        .insert({
          user_id: user.id,
          name,
          key_hash: key,
          prefix,
          suffix,
        })
        .select()
        .single();

      await logAudit(user.id, 'create_api_key', { name, keyId: data.id });

      return new Response(
        JSON.stringify({ success: true, key, id: data.id }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'DELETE') {
      const body = await req.json();
      const { id } = body;

      await admin
        .from('api_keys')
        .update({ revoked: true })
        .eq('id', id)
        .eq('user_id', user.id);

      await logAudit(user.id, 'revoke_api_key', { keyId: id });

      return new Response(
        JSON.stringify({ success: true }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw new Error('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});
