import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    if (req.method === 'GET' && action === 'list') {
      const limit = parseInt(url.searchParams.get('limit') || '30');
      
      const { data, error } = await supabase
        .from('service_testimonials')
        .select('id, user_name, device_model, service_type, rating, comment, technician_name, created_at')
        .eq('is_verified', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;

      return new Response(JSON.stringify({ success: true, data }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'POST' && action === 'create') {
      const authHeader = req.headers.get('Authorization');
      if (!authHeader) throw new Error('Unauthorized');

      const authClient = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_ANON_KEY') ?? '',
        { global: { headers: { Authorization: authHeader } } }
      );

      const { data: { session } } = await authClient.auth.getSession();
      if (!session?.user) throw new Error('Unauthorized');

      const body = await req.json();
      const { booking_id, rating, comment, device_model, service_type, technician_name } = body;

      if (!booking_id || !rating || !comment) {
        throw new Error('Missing required fields');
      }

      const { data: booking, error: bookingError } = await supabase
        .from('service_bookings')
        .select('id, device_model, service_type')
        .eq('id', booking_id)
        .eq('user_id', session.user.id)
        .single();

      if (bookingError || !booking) {
        throw new Error('Booking not found or access denied');
      }

      const { data: existing } = await supabase
        .from('service_testimonials')
        .select('id')
        .eq('booking_id', booking_id)
        .maybeSingle();

      if (existing) {
        throw new Error('You have already reviewed this service');
      }

      const { data, error } = await supabase
        .from('service_testimonials')
        .insert({
          booking_id,
          user_id: session.user.id,
          user_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Customer',
          device_model: device_model || booking.device_model,
          service_type: service_type || booking.service_type,
          rating,
          comment,
          technician_name: technician_name || null,
          is_verified: true,
        })
        .select()
        .single();

      if (error) throw error;

      await supabase
        .from('service_bookings')
        .update({ has_reviewed: true })
        .eq('id', booking_id);

      return new Response(JSON.stringify({ success: true, data }), {
        status: 201,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'DELETE' && action === 'delete') {
      const authHeader = req.headers.get('Authorization');
      if (!authHeader) throw new Error('Unauthorized');

      const authClient = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_ANON_KEY') ?? '',
        { global: { headers: { Authorization: authHeader } } }
      );

      const { data: { session } } = await authClient.auth.getSession();
      if (!session?.user) throw new Error('Unauthorized');

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

      if (!profile || !['admin', 'super_admin'].includes(profile.role)) {
        throw new Error('Admin access required');
      }

      const body = await req.json();
      const { id } = body;

      if (!id) throw new Error('Testimonial ID is required');

      const { error } = await supabase
        .from('service_testimonials')
        .delete()
        .eq('id', id);

      if (error) throw error;

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    throw new Error('Invalid action or method');
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: error.message === 'Unauthorized' ? 401 : 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});