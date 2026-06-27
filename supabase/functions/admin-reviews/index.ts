import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { requireAdmin } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError, ApiError } from '../_shared/errors.ts';
import { logAudit } from '../_shared/audit.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const adminUser = await requireAdmin(req);
    const admin = createAdminClient();

    if (req.method === 'GET') {
      const { data: reviews, error } = await admin
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: reviews }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      const body = await req.json();
      const { reviewId, action } = body;

      if (!reviewId || !action) {
        throw ApiError.badRequest('reviewId and action are required');
      }

      const validActions = ['approve', 'reject', 'feature', 'delete'];
      if (!validActions.includes(action)) {
        throw ApiError.badRequest('Invalid action');
      }

      let updateData: any = {};

      if (action === 'approve') {
        updateData = {
          status: 'approved',
          approved_at: new Date().toISOString(),
          approved_by: adminUser.id,
        };
      } else if (action === 'reject') {
        updateData = {
          status: 'rejected',
          rejected_at: new Date().toISOString(),
          rejected_by: adminUser.id,
        };
      } else if (action === 'feature') {
        updateData = { is_featured: true };
      } else if (action === 'delete') {
        updateData = {
          is_deleted: true,
          deleted_at: new Date().toISOString(),
        };
      }

      const { error } = await admin
        .from('reviews')
        .update(updateData)
        .eq('id', reviewId);

      if (error) throw error;

      await logAudit(adminUser.id, `${action}_review`, { reviewId });

      return new Response(
        JSON.stringify({ success: true, message: `Review ${action}d` }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});