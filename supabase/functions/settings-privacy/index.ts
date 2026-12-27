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
    const { action } = body;

    if (action === 'export') {
      const [profile, services, reviews] = await Promise.all([
        admin.from('profiles').select('*').eq('id', user.id).single(),
        admin.from('services').select('*').eq('customer_id', user.id),
        admin.from('reviews').select('*').eq('user_id', user.id),
      ]);

      await logAudit(user.id, 'export_data', {});

      return new Response(
        JSON.stringify({
          success: true,
          data: {
            profile: profile.data,
            services: services.data,
            reviews: reviews.data,
            exported_at: new Date().toISOString(),
          },
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'delete') {
      await admin.from('reviews').delete().eq('user_id', user.id);
      await admin.from('services').delete().eq('customer_id', user.id);
      await admin.from('api_keys').delete().eq('user_id', user.id);
      await admin.from('team_members').delete().eq('invited_by', user.id);
      await admin.from('profiles').delete().eq('id', user.id);
      await admin.auth.admin.deleteUser(user.id);

      return new Response(
        JSON.stringify({ success: true }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    throw new Error('Invalid action');
  } catch (error) {
    return handleError(error);
  }
});
