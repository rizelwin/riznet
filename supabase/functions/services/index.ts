import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser, checkAdmin, getIpHash } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';

const VALID_STATUSES = ['received', 'checking', 'repair', 'done'] as const;
type ServiceStatus = (typeof VALID_STATUSES)[number];

const STATUS_MAP_TO_DB: Record<ServiceStatus, string> = {
  received: 'pending',
  checking: 'confirmed',
  repair: 'in_progress',
  done: 'completed',
};

const STATUS_TITLES: Record<ServiceStatus, string> = {
  received: 'Perangkat Diterima',
  checking: 'Sedang Diagnosa',
  repair: 'Dalam Perbaikan',
  done: 'Selesai Diperbaiki',
};

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');
    const serviceId = pathParts[pathParts.length - 1];

    if (req.method === 'GET') {
      // Admin: Get all services
      const isAdmin = await checkAdmin(req);
      if (!isAdmin) {
        throw new Error('Unauthorized');
      }

      const admin = createAdminClient();
      const { data: services, error } = await admin
        .from('service_bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ services }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      // Admin: Update service status
      const user = await getUser(req);
      const isAdmin = await checkAdmin(req);
      if (!isAdmin) {
        throw new Error('Forbidden');
      }

      const body = await req.json();
      const { status, note } = body;

      if (!status || !VALID_STATUSES.includes(status as ServiceStatus)) {
        throw new Error('Invalid status');
      }

      if (!note || note.trim().length < 3) {
        throw new Error('Tracking note is required (min 3 chars)');
      }

      const admin = createAdminClient();
      const dbStatus = STATUS_MAP_TO_DB[status as ServiceStatus];

      const { error: updateError } = await admin
        .from('service_bookings')
        .update({ status: dbStatus, updated_at: new Date().toISOString() })
        .eq('id', serviceId);

      if (updateError) throw updateError;

      const { error: logError } = await admin
        .from('service_tracking_logs')
        .insert({
          booking_id: serviceId,
          status: status,
          title: STATUS_TITLES[status as ServiceStatus],
          description: note.trim(),
          created_by: user.id,
        });

      if (logError) throw logError;

      return new Response(
        JSON.stringify({ success: true, message: 'Status & tracking updated' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw new Error('Method not allowed');
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: error.message === 'Unauthorized' ? 401 : 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});