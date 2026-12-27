import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'messages': {
        const limit = parseInt(searchParams.get('limit') || '100');
        const before = searchParams.get('before');

        let query = supabase
          .from('community_chat_messages')
          .select(`
            *,
            user:profiles!user_id(id, full_name, avatar_url, role)
          `)
          .eq('is_deleted', false)
          .order('created_at', { ascending: true })
          .limit(limit);

        if (before) {
          query = query.lt('created_at', before);
        }

        const { data, error } = await query;

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: data || [] }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'send': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { message, reply_to } = body;

        if (!message || message.trim().length === 0) {
          throw new Error('Message cannot be empty');
        }

        if (message.length > 2000) {
          throw new Error('Message too long (max 2000 characters)');
        }

        const { data, error } = await supabase
          .from('community_chat_messages')
          .insert({
            user_id: user.id,
            message: message.trim(),
            reply_to: reply_to || null,
          })
          .select(`
            *,
            user:profiles!user_id(id, full_name, avatar_url, role)
          `)
          .single();

        if (error) throw error;

        await supabase
          .from('community_members')
          .update({ last_active_at: new Date().toISOString() })
          .eq('user_id', user.id);

        return new Response(
          JSON.stringify({ data }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'react': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { message_id, emoji } = body;

        const { data: message } = await supabase
          .from('community_chat_messages')
          .select('reactions')
          .eq('id', message_id)
          .single();

        if (!message) throw new Error('Message not found');

        const reactions = (message.reactions as Record<string, string[]>) || {};
        const users = reactions[emoji] || [];

        if (users.includes(user.id)) {
          reactions[emoji] = users.filter(id => id !== user.id);
          if (reactions[emoji].length === 0) {
            delete reactions[emoji];
          }
        } else {
          reactions[emoji] = [...users, user.id];
        }

        const { error } = await supabase
          .from('community_chat_messages')
          .update({ reactions })
          .eq('id', message_id);

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true, reactions }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'delete': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { message_id } = body;

        const { data: message } = await supabase
          .from('community_chat_messages')
          .select('user_id')
          .eq('id', message_id)
          .single();

        if (!message) throw new Error('Message not found');
        if (message.user_id !== user.id) throw new Error('Not authorized');

        const { error } = await supabase
          .from('community_chat_messages')
          .update({ is_deleted: true, message: '[deleted]' })
          .eq('id', message_id);

        if (error) throw error;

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
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});