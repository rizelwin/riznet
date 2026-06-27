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

    const body = await req.json();
    const {
      invoice_number,
      queue_number,
      reference,
      plan,
      amount,
      sender_name,
      sender_phone,
      payment_method,
      notes,
    } = body;

    if (!plan || !amount || !sender_name || !sender_phone) {
      throw new Error('Missing required fields');
    }

    const { data, error } = await admin
      .from('payments')
      .insert({
        user_id: user.id,
        invoice_number,
        queue_number,
        reference,
        plan,
        amount,
        sender_name,
        sender_phone,
        payment_method,
        notes,
        status: 'pending',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    await logAudit(user.id, 'create_payment', { invoice_number, plan, amount });

    return new Response(
      JSON.stringify({ success: true, payment: data }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
