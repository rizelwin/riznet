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
    const url = new URL(req.url);

    if (req.method === 'GET') {
      // Get all users
      const { data: users, error } = await admin
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return new Response(
        JSON.stringify({ success: true, data: users }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'PATCH') {
      // Update user role
      const body = await req.json();
      const { userId, role } = body;

      if (!userId || !role) {
        throw ApiError.badRequest('userId and role are required');
      }

      const validRoles = ['user', 'admin', 'super_admin'];
      if (!validRoles.includes(role)) {
        throw ApiError.badRequest('Invalid role');
      }

      const { error } = await admin
        .from('profiles')
        .update({ role, updated_at: new Date().toISOString() })
        .eq('id', userId);

      if (error) throw error;

      await logAudit(adminUser.id, 'update_user_role', { userId, role });

      return new Response(
        JSON.stringify({ success: true, message: 'User role updated' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'DELETE') {
      // Delete user (soft delete)
      const { searchParams } = url;
      const userId = searchParams.get('userId');

      if (!userId) {
        throw ApiError.badRequest('userId is required');
      }

      const { error } = await admin
        .from('profiles')
        .update({ 
          is_deleted: true, 
          deleted_at: new Date().toISOString() 
        })
        .eq('id', userId);

      if (error) throw error;

      await logAudit(adminUser.id, 'delete_user', { userId });

      return new Response(
        JSON.stringify({ success: true, message: 'User deleted' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw ApiError.badRequest('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});