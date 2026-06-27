import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    const admin = createAdminClient();

    const { data: profile } = await admin
      .from('profiles')
      .select('plan, plan_status, plan_expires_at')
      .eq('id', user.id)
      .single();

    if (!profile) {
      return new Response(
        JSON.stringify({
          plan: 'free',
          status: 'active',
          expires_at: null,
          is_ad_free: false,
          days_remaining: null,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const plan = profile.plan || 'free';
    let status = profile.plan_status || 'active';
    let expires_at = profile.plan_expires_at;
    let days_remaining = null;

    if (expires_at) {
      const expDate = new Date(expires_at);
      const now = new Date();
      const diffMs = expDate.getTime() - now.getTime();
      days_remaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      if (days_remaining <= 0) {
        status = 'expired';
        await admin
          .from('profiles')
          .update({
            plan: 'free',
            plan_status: 'active',
            plan_expires_at: null,
          })
          .eq('id', user.id);

        return new Response(
          JSON.stringify({
            plan: 'free',
            status: 'active',
            expires_at: null,
            is_ad_free: false,
            days_remaining: null,
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    const is_ad_free = plan === 'pro' || plan === 'enterprise';

    return new Response(
      JSON.stringify({
        plan,
        status,
        expires_at,
        is_ad_free,
        days_remaining,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
