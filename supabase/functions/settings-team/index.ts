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
    const admin = createAdminClient();

    if (req.method === 'GET') {
      const { data } = await admin
        .from('team_members')
        .select('*')
        .eq('invited_by', user.id);

      return new Response(
        JSON.stringify({ members: data || [] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const { email, role } = body;

      if (!email) throw new Error('Email required');

      await admin.from('team_members').insert({
        email,
        role,
        invited_by: user.id,
        status: 'pending',
      });

      await logAudit(user.id, 'invite_team_member', { email, role });

      return new Response(
        JSON.stringify({ success: true }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw new Error('Method not allowed');
  } catch (error) {
    return handleError(error);
  }
});
