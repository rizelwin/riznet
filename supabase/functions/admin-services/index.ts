import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { requireAdmin } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError, ApiError } from '../_shared/errors.ts';
import { logAudit } from '../_shared/audit.ts';

const VALID_STATUSES = ['received', 'checking', 'repair', 'done'] as const;
const STATUS_MAP: Record<string, string> = {
  received: 'pending',
  checking: 'confirmed',
  repair: 'in_progress',
  done: 'completed',
};

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const adminUser = await requireAdmin(req);
    const admin = createAdminClient();
    const url = new URL(req.url);

    if (req.method === 'GET') {
      const { data: services, error } = await admin
        .from('service_bookings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: services }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      const body = await req.json();
      const { serviceId, status, note } = body;

      if (!serviceId || !status || !note) {
        throw ApiError.badRequest('serviceId, status, and note are required');
      }

      if (!VALID_STATUSES.includes(status as any)) {
        throw ApiError.badRequest('Invalid status');
      }

      if (note.trim().length < 3) {
        throw ApiError.badRequest('Note must be at least 3 characters');
      }

      const dbStatus = STATUS_MAP[status];

      const { error: updateError } = await admin
        .from('service_bookings')
        .update({ 
          status: dbStatus, 
          updated_at: new Date().toISOString() 
        })
        .eq('id', serviceId);

      if (updateError) throw updateError;

      const { error: logError } = await admin
        .from('service_tracking_logs')
        .insert({
          booking_id: serviceId,
          status: status,
          title: status.charAt(0).toUpperCase() + status.slice(1),
          description: note.trim(),
          created_by: adminUser.id,
        });

      if (logError) throw logError;

      await logAudit(adminUser.id, 'update_service_status', { serviceId, status });

      return new Response(
        JSON.stringify({ success: true, message: 'Service updated' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});