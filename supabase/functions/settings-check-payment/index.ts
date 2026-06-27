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

    const body = await req.json();
    const { reference } = body;

    if (!reference) {
      throw new Error('Reference required');
    }

    const { data: payment } = await admin
      .from('payments')
      .select('*')
      .eq('reference', reference)
      .single();

    if (!payment) {
      throw new Error('Payment not found');
    }

    if (payment.status === 'paid' || payment.status === 'approved') {
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      await admin
        .from('profiles')
        .update({
          plan: payment.plan,
          plan_status: 'active',
          plan_expires_at: expiresAt.toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', payment.user_id);

      await admin.from('billing_history').insert({
        user_id: payment.user_id,
        plan: payment.plan,
        amount: payment.amount,
        status: 'paid',
        method: payment.payment_method,
        invoice_number: payment.invoice_number,
        paid_at: new Date().toISOString(),
      });

      return new Response(
        JSON.stringify({
          status: 'paid',
          plan: payment.plan,
          activated: true,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ status: payment.status }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
