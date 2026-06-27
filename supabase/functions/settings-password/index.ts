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

    const body = await req.json();
    const { new_password } = body;

    if (!new_password || new_password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }

    const { error } = await admin.auth.admin.updateUserById(user.id, {
      password: new_password,
    });

    if (error) throw error;

    await logAudit(user.id, 'change_password', {});

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
