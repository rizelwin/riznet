import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';
import { logAudit } from '../_shared/audit.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    if (!user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const admin = createAdminClient();

    if (req.method === 'PUT') {
      const body = await req.json();
      const { new_password } = body;

      if (!new_password || typeof new_password !== 'string') {
        return new Response(
          JSON.stringify({ error: 'New password is required' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      if (new_password.length < 8) {
        return new Response(
          JSON.stringify({ error: 'Password must be at least 8 characters' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const { error: updateError } = await admin.auth.admin.updateUserById(
        user.id,
        { password: new_password }
      );

      if (updateError) {
        console.error('[PASSWORD] Update error:', updateError);
        throw new Error(`Failed to update password: ${updateError.message}`);
      }

      await logAudit(user.id, 'change_password', { 
        success: true,
        timestamp: new Date().toISOString()
      });

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Password updated successfully'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    return handleError(error);
  }
});