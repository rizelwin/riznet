import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'list': {
        const authHeader = req.headers.get('Authorization');
        let userId: string | null = null;
        let isAdmin = false;

        if (authHeader) {
          const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
          if (user) {
            userId = user.id;
            const { data: profile } = await supabase
              .from('profiles')
              .select('role')
              .eq('id', user.id)
              .single();
            isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';
          }
        }

        let query = supabase
          .from('services')
          .select('*, technician:profiles!technician_id(full_name, phone)')
          .order('created_at', { ascending: false });

        if (!isAdmin && userId) {
          query = query.eq('user_id', userId);
        } else if (!isAdmin && !userId) {
          return new Response(
            JSON.stringify({ data: [] }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        const { data, error } = await query;
        if (error) throw error;

        const formattedData = (data || []).map((service: any) => ({
          ...service,
          technician_name: service.technician?.full_name || null,
          technician_phone: service.technician?.phone || null,
        }));

        return new Response(
          JSON.stringify({ data: formattedData }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'track': {
        const trackingNumber = searchParams.get('tracking_number');
        if (!trackingNumber) throw new Error('Tracking number is required');

        const { data: service, error } = await supabase
          .from('services')
          .select('*, technician:profiles!technician_id(full_name, phone)')
          .eq('tracking_number', trackingNumber)
          .single();

        if (error || !service) throw new Error('Service not found');

        const formattedService = {
          ...service,
          technician_name: service.technician?.full_name || null,
          technician_phone: service.technician?.phone || null,
        };

        return new Response(
          JSON.stringify({ data: formattedService }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'stats': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';

        let baseQuery = supabase.from('services').select('*');
        if (!isAdmin) {
          baseQuery = baseQuery.eq('user_id', user.id);
        }

        const { data: allServices } = await baseQuery;

        const stats = {
          total: allServices?.length || 0,
          pending: allServices?.filter((s: any) => s.status === 'pending').length || 0,
          inProgress: allServices?.filter((s: any) => ['received', 'diagnosing', 'quotation', 'in-progress', 'quality-check'].includes(s.status)).length || 0,
          completed: allServices?.filter((s: any) => s.status === 'completed').length || 0,
          cancelled: allServices?.filter((s: any) => s.status === 'cancelled').length || 0,
          delivered: allServices?.filter((s: any) => s.status === 'delivered').length || 0,
          totalRevenue: allServices
            ?.filter((s: any) => s.status === 'completed' || s.status === 'delivered')
            .reduce((sum: number, s: any) => sum + (s.total_cost || 0), 0) || 0,
          avgCompletionTime: 0,
        };

        return new Response(
          JSON.stringify(stats),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'create': {
        const authHeader = req.headers.get('Authorization');
        let userId: string | null = null;

        if (authHeader) {
          const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
          if (user) userId = user.id;
        }

        const body = await req.json();
        const {
          device_type,
          device_brand,
          device_model,
          device_serial,
          issue_description,
          priority,
          customer_name,
          customer_phone,
          customer_email,
          customer_address,
        } = body;

        if (!device_type || !device_brand || !device_model || !issue_description || !customer_name || !customer_phone) {
          throw new Error('Missing required fields');
        }

        const { data: trackingData, error: trackingError } = await supabase.rpc('generate_tracking_number', {
          p_device_type: device_type,
          p_brand: device_brand,
        });

        if (trackingError || !trackingData) {
          throw new Error('Failed to generate tracking number');
        }

        const { data: service, error } = await supabase
          .from('services')
          .insert({
            tracking_number: trackingData,
            user_id: userId,
            device_type,
            device_brand,
            device_model,
            device_serial: device_serial || null,
            issue_description,
            priority: priority || 'normal',
            customer_name,
            customer_phone,
            customer_email: customer_email || null,
            customer_address: customer_address || null,
            status: 'pending',
          })
          .select()
          .single();

        if (error) throw error;

        await supabase.rpc('log_service_change', {
          p_service_id: service.id,
          p_action: 'created',
          p_new_status: 'pending',
          p_notes: 'Service created',
          p_performed_by: userId,
        });

        return new Response(
          JSON.stringify({ data: service }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'update': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { id, ...updateData } = body;

        if (!id) throw new Error('Service ID is required');

        const { data: oldService } = await supabase
          .from('services')
          .select('status')
          .eq('id', id)
          .single();

        const { data: service, error } = await supabase
          .from('services')
          .update(updateData)
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        if (updateData.status && updateData.status !== oldService?.status) {
          await supabase.rpc('log_service_change', {
            p_service_id: id,
            p_action: 'status_changed',
            p_old_status: oldService?.status,
            p_new_status: updateData.status,
            p_notes: updateData.notes || null,
            p_performed_by: user.id,
          });

          if (updateData.status === 'completed') {
            await supabase
              .from('services')
              .update({ completed_at: new Date().toISOString() })
              .eq('id', id);
          }
        }

        return new Response(
          JSON.stringify({ data: service }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'update-status': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { id, status, notes } = body;

        if (!id || !status) throw new Error('Service ID and status are required');

        const { data: oldService } = await supabase
          .from('services')
          .select('status')
          .eq('id', id)
          .single();

        const updateData: any = { status };
        if (status === 'completed') {
          updateData.completed_at = new Date().toISOString();
        }

        const { data: service, error } = await supabase
          .from('services')
          .update(updateData)
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        await supabase.rpc('log_service_change', {
          p_service_id: id,
          p_action: 'status_changed',
          p_old_status: oldService?.status,
          p_new_status: status,
          p_notes: notes || null,
          p_performed_by: user.id,
        });

        return new Response(
          JSON.stringify({ data: service }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'assign-technician': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { service_id, technician_id } = body;

        if (!service_id || !technician_id) throw new Error('Service ID and technician ID are required');

        const { data: technician } = await supabase
          .from('service_technicians')
          .select('*, profiles(full_name, phone)')
          .eq('id', technician_id)
          .single();

        if (!technician) throw new Error('Technician not found');

        const { data: service, error } = await supabase
          .from('services')
          .update({
            technician_id: technician.user_id,
            technician_name: technician.profiles?.full_name,
            technician_phone: technician.profiles?.phone || technician.phone,
          })
          .eq('id', service_id)
          .select()
          .single();

        if (error) throw error;

        await supabase.rpc('log_service_change', {
          p_service_id: service_id,
          p_action: 'technician_assigned',
          p_notes: `Technician ${technician.profiles?.full_name} assigned`,
          p_performed_by: user.id,
        });

        return new Response(
          JSON.stringify({ data: service }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'delete': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { id } = body;

        if (!id) throw new Error('Service ID is required');

        const { error } = await supabase
          .from('services')
          .delete()
          .eq('id', id);

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'technicians': {
        const { data, error } = await supabase
          .from('service_technicians')
          .select('*, profiles(full_name, phone)')
          .eq('is_available', true);

        if (error) throw error;

        const formattedData = (data || []).map((tech: any) => ({
          id: tech.id,
          user_id: tech.user_id,
          full_name: tech.profiles?.full_name || tech.full_name,
          phone: tech.profiles?.phone || tech.phone,
          specialization: tech.specialization,
          is_available: tech.is_available,
        }));

        return new Response(
          JSON.stringify({ data: formattedData }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});