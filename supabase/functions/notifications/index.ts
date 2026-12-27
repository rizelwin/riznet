import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { action, notificationId, userId, channel, payload } = await req.json();
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    switch (action) {
      case 'create': {
        const { data, error } = await supabase
          .from('notifications')
          .insert({
            user_id: userId,
            type: payload.type || 'system_alert',
            channel: channel || 'in_app',
            priority: payload.priority || 'normal',
            status: 'pending',
            payload: payload,
          })
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true, notification: data }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'send': {
        const { data: notification, error: fetchError } = await supabase
          .from('notifications')
          .select('*')
          .eq('id', notificationId)
          .single();

        if (fetchError || !notification) {
          throw new Error('Notification not found');
        }

        if (notification.channel === 'email') {
          console.log('Sending email for notification:', notificationId);
        } else if (notification.channel === 'push') {
          console.log('Sending push for notification:', notificationId);
        }

        await supabase
          .from('notifications')
          .update({ status: 'sent' })
          .eq('id', notificationId);

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});