import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError, ApiError } from '../_shared/errors.ts';
import { getIpHash } from '../_shared/auth.ts';
import { logAudit } from '../_shared/audit.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const admin = createAdminClient();
    const ipHash = getIpHash(req);

    if (req.method === 'GET') {
      const { count, error } = await admin
        .from('subscribers')
        .select('*', { count: 'exact', head: true })
        .is('unsubscribed_at', null);

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: { count: count ?? 0 } }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const { email } = body;

      if (!email || !email.includes('@')) {
        throw ApiError.badRequest('Invalid email');
      }

      const normalizedEmail = email.trim().toLowerCase();

      // Check if already subscribed
      const { data: existing } = await admin
        .from('subscribers')
        .select('id, unsubscribed_at')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (existing) {
        if (existing.unsubscribed_at) {
          // Re-subscribe
          await admin
            .from('subscribers')
            .update({ 
              unsubscribed_at: null, 
              resubscribed_at: new Date().toISOString() 
            })
            .eq('id', existing.id);

          await logAudit(null, 'subscriber_resubscribed', { email: normalizedEmail }, ipHash);

          return new Response(
            JSON.stringify({ success: true, message: 'Welcome back!' }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        throw ApiError.conflict('Already subscribed');
      }

      // Insert new subscriber
      const { error } = await admin.from('subscribers').insert({
        email: normalizedEmail,
        ip_hash: ipHash,
        subscribed_at: new Date().toISOString(),
        is_verified: false,
      });

      if (error) {
        if (error.code === '23505') {
          throw ApiError.conflict('Already subscribed');
        }
        throw error;
      }

      await logAudit(null, 'subscriber_created', { email: normalizedEmail }, ipHash);

      return new Response(
        JSON.stringify({ success: true, message: 'Subscribed successfully' }),
        { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});