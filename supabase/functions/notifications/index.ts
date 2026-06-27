import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser, checkAdmin } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    const isAdmin = await checkAdmin(req);

    const body = await req.json();
    const { type, title, message, link, targetUserId, priority, metadata } = body;

    if (!title || !message) {
      throw new Error('Title and message are required');
    }

    const admin = createAdminClient();

    // If admin, can send to any user. Otherwise, only to self
    const finalTargetUserId = isAdmin ? targetUserId : user.id;

    const { data, error } = await admin
      .from('notifications')
      .insert({
        type: type || 'custom',
        title,
        message,
        link,
        target_user_id: finalTargetUserId,
        priority: priority || 'normal',
        metadata: metadata || {},
        is_read: false,
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(
      JSON.stringify({ success: true, data }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});