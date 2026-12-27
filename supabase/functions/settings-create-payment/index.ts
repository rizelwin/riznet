import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const { data: { user } } = await supabaseAdmin.auth.getUser(authHeader);
    if (!user) {
      throw new Error('Unauthorized');
    }

    const { 
      invoice_number, 
      queue_number, 
      reference, 
      plan, 
      amount, 
      sender_name, 
      sender_phone, 
      payment_method,
      notes 
    } = await req.json();

    const requiredFields = ['invoice_number', 'queue_number', 'reference', 'plan', 'amount', 'sender_name', 'sender_phone', 'payment_method'];
    for (const field of requiredFields) {
      if (!eval(field)) {
        throw new Error(`${field} is required`);
      }
    }

    if (amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    const { data: payment, error } = await supabaseAdmin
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
        notes: notes || null,
        status: 'pending',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(
      JSON.stringify({ 
        success: true, 
        payment_id: payment.id,
        status: payment.status 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('Error in create-payment function:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});