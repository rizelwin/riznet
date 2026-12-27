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
      const filter = url.searchParams.get('filter');

      let query = admin
        .from('article_comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter === 'approved') {
        query = query.eq('is_approved', true).eq('is_spam', false).eq('is_deleted', false);
      } else if (filter === 'pending') {
        query = query.eq('is_approved', false).eq('is_spam', false).eq('is_deleted', false);
      } else if (filter === 'spam') {
        query = query.eq('is_spam', true).eq('is_deleted', false);
      } else if (filter === 'pinned') {
        query = query.eq('is_pinned', true).eq('is_deleted', false);
      } else if (filter === 'deleted') {
        query = query.eq('is_deleted', true);
      }

      const { data: comments, error } = await query;
      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: comments }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      const body = await req.json();
      const { commentId, action, value, hard_delete } = body;

      if (!commentId || !action) {
        throw ApiError.badRequest('commentId and action are required');
      }

      const validActions = ['approve', 'pin', 'highlight', 'spam', 'delete'];
      if (!validActions.includes(action)) {
        throw ApiError.badRequest('Invalid action');
      }

      if (action === 'delete' && hard_delete === true) {
        const { error } = await admin
          .from('article_comments')
          .delete()
          .eq('id', commentId);

        if (error) throw error;

        await logAudit(adminUser.id, 'hard_delete_comment', { commentId });

        return new Response(
          JSON.stringify({ success: true, message: 'Comment permanently deleted from database' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      let updateData: any = {};

      if (action === 'approve') {
        updateData = { is_approved: true, is_spam: false, status: 'approved', is_deleted: false };
      } else if (action === 'pin') {
        updateData = { is_pinned: value ?? true };
      } else if (action === 'highlight') {
        updateData = { is_highlighted: value ?? true };
      } else if (action === 'spam') {
        updateData = { is_spam: value ?? true, is_approved: false, status: 'spam' };
      } else if (action === 'delete') {
        updateData = {
          is_deleted: true,
          deleted_at: new Date().toISOString(),
          status: 'deleted',
        };
      }

      const { error } = await admin
        .from('article_comments')
        .update(updateData)
        .eq('id', commentId);

      if (error) throw error;

      await logAudit(adminUser.id, `${action}_comment`, { commentId, value, type: 'soft_action' });

      return new Response(
        JSON.stringify({ success: true, message: `Comment ${action}d successfully` }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});