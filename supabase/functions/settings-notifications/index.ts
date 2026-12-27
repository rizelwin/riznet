import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    const admin = createAdminClient();

    const body = await req.json();
    const {
      email_notifications,
      sms_notifications,
      push_notifications,
      marketing_emails,
      security_alerts,
    } = body;

    const { error } = await admin
      .from('profiles')
      .update({
        email_notifications,
        sms_notifications,
        push_notifications,
        marketing_emails,
        security_alerts,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (error) throw error;

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
