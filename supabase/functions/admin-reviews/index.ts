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
      const url = new URL(req.url);
      const status = url.searchParams.get('status');
      const limit = parseInt(url.searchParams.get('limit') || '50');
      const offset = parseInt(url.searchParams.get('offset') || '0');

      let query = admin
        .from('reviews')
        .select('*, images:review_images(id, image_url, display_order)')
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (status && status !== 'all') {
        query = query.eq('status', status);
      }

      const { data: reviews, error, count } = await query;

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: reviews, count }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      const body = await req.json();
      const { reviewId, action, reason } = body;

      if (!reviewId || !action) {
        throw ApiError.badRequest('reviewId and action are required');
      }

      const validActions = ['approve', 'reject', 'feature', 'unfeature', 'delete'];
      if (!validActions.includes(action)) {
        throw ApiError.badRequest('Invalid action');
      }

      let updateData: Record<string, any> = {};
      const now = new Date().toISOString();

      if (action === 'approve') {
        updateData = {
          status: 'approved',
          is_approved: true,
          reviewed_at: now,
          reviewed_by: adminUser.id,
          updated_at: now,
        };
      } else if (action === 'reject') {
        updateData = {
          status: 'rejected',
          is_approved: false,
          rejection_reason: reason || null,
          reviewed_at: now,
          reviewed_by: adminUser.id,
          updated_at: now,
        };
      } else if (action === 'feature') {
        updateData = { is_featured: true, updated_at: now };
      } else if (action === 'unfeature') {
        updateData = { is_featured: false, updated_at: now };
      
      } else if (action === 'delete') {
        const { data: images } = await admin
          .from('review_images')
          .select('image_path')
          .eq('review_id', reviewId);

        if (images && images.length > 0) {
          const pathsToDelete = images.map(img => img.image_path);
          await admin.storage.from('user-data').remove(pathsToDelete);
        }

        const { error: deleteError } = await admin
          .from('reviews')
          .delete()
          .eq('id', reviewId);

        if (deleteError) throw deleteError;

        await logAudit(adminUser.id, 'hard_delete_review', { reviewId });

        return new Response(
          JSON.stringify({ success: true, message: 'Review permanently deleted' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const { error } = await admin
        .from('reviews')
        .update(updateData)
        .eq('id', reviewId);

      if (error) throw error;

      await logAudit(adminUser.id, `${action}_review`, { reviewId });

      return new Response(
        JSON.stringify({ success: true, message: `Review ${action}ed successfully` }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});