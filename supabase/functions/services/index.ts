// filepath: supabase/functions/services/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { action, payload } = await req.json();

    switch (action) {
      case 'track': {
        const { tracking_number } = payload;
        const { data, error } = await supabase
          .from('services')
          .select(`
            *,
            customers:customer_id (full_name, phone, email),
            technicians:technician_id (full_name, phone)
          `)
          .eq('tracking_number', tracking_number)
          .maybeSingle();

        if (error) throw error;
        
        return new Response(
          JSON.stringify({ 
            success: true, 
            data: data ? {
              ...data,
              customer_name: data.customers?.full_name,
              technician_name: data.technicians?.full_name,
            } : null 
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'stats': {
        const { data: services, error } = await supabase
          .from('services')
          .select('status, total_cost, created_at, completed_at');

        if (error) throw error;

        const stats = {
          total: services.length,
          pending: services.filter(s => s.status === 'pending').length,
          inProgress: services.filter(s => 
            ['received', 'diagnosing', 'in-progress', 'quotation', 'quality-check'].includes(s.status)
          ).length,
          completed: services.filter(s => s.status === 'completed').length,
          cancelled: services.filter(s => s.status === 'cancelled').length,
          totalRevenue: services
            .filter(s => s.status === 'completed')
            .reduce((sum, s) => sum + (s.total_cost || 0), 0),
        };

        return new Response(
          JSON.stringify({ success: true, data: stats }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error(`Unknown action: ${action}`);
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});