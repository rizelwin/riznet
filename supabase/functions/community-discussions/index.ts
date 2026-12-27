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
    const discussionId = searchParams.get('id');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const sort = searchParams.get('sort') || 'latest';

    switch (action) {
      case 'list': {
        let query = supabase
          .from('community_discussions')
          .select(`
            *,
            author:profiles!author_id(id, full_name, avatar_url, role),
            category:community_categories(id, name, slug, icon, color),
            last_reply_author:profiles!last_reply_by(id, full_name)
          `, { count: 'exact' })
          .order('is_pinned', { ascending: false })
          .order('created_at', { ascending: false })
          .range((page - 1) * limit, page * limit - 1);

        if (category && category !== 'all') {
          const { data: catData } = await supabase
            .from('community_categories')
            .select('id')
            .eq('slug', category)
            .single();
          
          if (catData) {
            query = query.eq('category_id', catData.id);
          }
        }

        if (search) {
          query = query.or(`title.ilike.%${search}%,content.ilike.%${search}%,tags.cs.{${search}}`);
        }

        const { data, error, count } = await query;

        if (error) throw error;

        return new Response(
          JSON.stringify({ data, count, page, limit }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'get': {
        if (!discussionId) throw new Error('Discussion ID required');

        const { data: discussion, error } = await supabase
          .from('community_discussions')
          .select(`
            *,
            author:profiles!author_id(id, full_name, avatar_url, role),
            category:community_categories(id, name, slug, icon, color)
          `)
          .eq('id', discussionId)
          .single();

        if (error) throw error;

        await supabase
          .from('community_discussions')
          .update({ views_count: discussion.views_count + 1 })
          .eq('id', discussionId);

        const { data: replies } = await supabase
          .from('community_replies')
          .select(`
            *,
            author:profiles!author_id(id, full_name, avatar_url, role)
          `)
          .eq('discussion_id', discussionId)
          .order('created_at', { ascending: true });

        return new Response(
          JSON.stringify({ data: { ...discussion, replies: replies || [] } }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'create': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { title, content, category_slug, tags } = body;

        let category_id = null;
        if (category_slug) {
          const { data: cat } = await supabase
            .from('community_categories')
            .select('id')
            .eq('slug', category_slug)
            .single();
          category_id = cat?.id || null;
        }

        const { data, error } = await supabase
          .from('community_discussions')
          .insert({
            title,
            content,
            author_id: user.id,
            category_id,
            tags: tags || [],
          })
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'like': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { discussion_id } = body;

        const { data: existing } = await supabase
          .from('community_discussion_likes')
          .select('id')
          .eq('discussion_id', discussion_id)
          .eq('user_id', user.id)
          .maybeSingle();

        if (existing) {
          await supabase
            .from('community_discussion_likes')
            .delete()
            .eq('id', existing.id);

          await supabase.rpc('decrement_likes', { discussion_id });
        } else {
          await supabase
            .from('community_discussion_likes')
            .insert({ discussion_id, user_id: user.id });

          await supabase.rpc('increment_likes', { discussion_id });
        }

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'stats': {
        const { data: discussions } = await supabase
          .from('community_discussions')
          .select('id', { count: 'exact', head: true });

        const { data: replies } = await supabase
          .from('community_replies')
          .select('id', { count: 'exact', head: true });

        const { data: members } = await supabase
          .from('community_members')
          .select('id', { count: 'exact', head: true });

        return new Response(
          JSON.stringify({
            total_discussions: discussions?.length || 0,
            total_replies: replies?.length || 0,
            total_members: members?.length || 0,
          }),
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