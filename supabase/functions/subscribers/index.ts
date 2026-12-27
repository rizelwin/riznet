// supabase/functions/subscribers/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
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

    const { action, email, name, phone, page, limit } = await req.json();

    if (action === 'count') {
      const { count, error } = await supabaseAdmin
        .from('subscribers')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

      if (error) throw error;

      return new Response(
        JSON.stringify({ 
          success: true, 
          count: count || 0 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }


    if (action === 'subscribe') {
      if (!email) {
        throw new Error('Email is required');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return new Response(
          JSON.stringify({ 
            success: false, 
            message: 'Invalid email format' 
          }),
          { 
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }

      const { data: existing } = await supabaseAdmin
        .from('subscribers')
        .select('id, status')
        .eq('email', email.toLowerCase())
        .maybeSingle();

      if (existing) {
        if (existing.status === 'active') {
          return new Response(
            JSON.stringify({ 
              success: false, 
              message: 'Already subscribed' 
            }),
            { 
              status: 400,
              headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
            }
          );
        }
        
        const { data, error } = await supabaseAdmin
          .from('subscribers')
          .update({
            status: 'active',
            subscribed_at: new Date().toISOString(),
            unsubscribed_at: null,
            name: name || null,
            phone: phone || null,
          })
          .eq('id', existing.id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ 
            success: true, 
            data,
            message: 'Welcome back! Successfully re-subscribed' 
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const { data, error } = await supabaseAdmin
        .from('subscribers')
        .insert({
          email: email.toLowerCase(),
          name: name || null,
          phone: phone || null,
          subscribed_at: new Date().toISOString(),
          status: 'active',
        })
        .select()
        .single();

      if (error) throw error;

      return new Response(
        JSON.stringify({ 
          success: true, 
          data,
          message: 'Successfully subscribed' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'unsubscribe') {
      if (!email) {
        throw new Error('Email is required');
      }

      const { error } = await supabaseAdmin
        .from('subscribers')
        .update({ 
          unsubscribed_at: new Date().toISOString(),
          status: 'unsubscribed'
        })
        .eq('email', email.toLowerCase());

      if (error) throw error;

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Successfully unsubscribed' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'check') {
      if (!email) {
        throw new Error('Email is required');
      }

      const { data } = await supabaseAdmin
        .from('subscribers')
        .select('email, status, subscribed_at')
        .eq('email', email.toLowerCase())
        .maybeSingle();

      return new Response(
        JSON.stringify({ 
          success: true, 
          subscribed: !!data && data.status === 'active',
          status: data?.status || null
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'list') {
      const currentPage = page || 1;
      const pageLimit = Math.min(limit || 20, 100);
      const start = (currentPage - 1) * pageLimit;
      const end = start + pageLimit - 1;

      const { data, count, error } = await supabaseAdmin
        .from('subscribers')
        .select('*', { count: 'exact' })
        .order('subscribed_at', { ascending: false })
        .range(start, end);

      if (error) throw error;

      return new Response(
        JSON.stringify({ 
          success: true, 
          data,
          total: count,
          page: currentPage,
          limit: pageLimit
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw new Error('Invalid action');
  } catch (error: any) {
    console.error('Error in subscribers function:', error);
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