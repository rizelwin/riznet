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
      const { data: comments, error } = await admin
        .from('comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: comments }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      const body = await req.json();
      const { commentId, action, value } = body;

      if (!commentId || !action) {
        throw ApiError.badRequest('commentId and action are required');
      }

      const validActions = ['approve', 'pin', 'highlight', 'spam', 'delete'];
      if (!validActions.includes(action)) {
        throw ApiError.badRequest('Invalid action');
      }

      let updateData: any = {};

      if (action === 'approve') {
        updateData = { is_approved: true };
      } else if (action === 'pin') {
        updateData = { is_pinned: value ?? true };
      } else if (action === 'highlight') {
        updateData = { is_highlighted: value ?? true };
      } else if (action === 'spam') {
        updateData = { is_spam: value ?? true };
      } else if (action === 'delete') {
        updateData = {
          is_deleted: true,
          deleted_at: new Date().toISOString(),
          content: '[Comment deleted by admin]',
        };
      }

      const { error } = await admin
        .from('comments')
        .update(updateData)
        .eq('id', commentId);

      if (error) throw error;

      await logAudit(adminUser.id, `${action}_comment`, { commentId, value });

      return new Response(
        JSON.stringify({ success: true, message: `Comment ${action}d` }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});