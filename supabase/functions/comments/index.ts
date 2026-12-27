import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { v4 as uuidv4 } from 'https://esm.sh/uuid@9.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-session-token, x-development-admin',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders, status: 200 });
  }

  try {
    if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(req.method)) {
      return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    const url = new URL(req.url);
    const pathSegments = url.pathname.split('/').filter(Boolean);
    const commentId = pathSegments[1];

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseKey) throw new Error('Missing Supabase credentials');

    const supabase = createClient(supabaseUrl, supabaseKey);

    let user = null;
    let isAdmin = false;
    let sessionToken = req.headers.get('x-session-token');
    const isDevAdmin = req.headers.get('x-development-admin') === 'true';

    const authHeader = req.headers.get('Authorization');
    if (authHeader || isDevAdmin) {
      try {
        let verifiedUser = null;
        
        if (authHeader) {
          const token = authHeader.replace('Bearer ', '');
          const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(token);
          if (!authError && authUser) {
            verifiedUser = authUser;
          }
        }

        // Fallback untuk development user jika tidak ada token valid tapi header dev aktif
        if (!verifiedUser && isDevAdmin) {
          verifiedUser = { 
            id: 'dev-admin-local', 
            email: 'rizelwinhaner@gmail.com',
            user_metadata: { full_name: 'Dev Admin' }
          };
        }

        if (verifiedUser) {
          user = verifiedUser;
          
          // CEKE AMAN: Pastikan ID adalah UUID valid sebelum query ke database
          // Ini mencegah error "invalid input syntax for type uuid"
          const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user.id);
          
          if (isValidUUID) {
            const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
            isAdmin = profile?.role === 'admin' || 
                      profile?.role === 'super_admin' || 
                      user.email?.toLowerCase() === 'rizelwinhaner@gmail.com';
          } else {
            // Jika bukan UUID valid (misal: dev user), cek berdasarkan email atau ID khusus
            console.log('[DEBUG] Non-UUID user ID detected, using fallback admin check');
            isAdmin = user.email?.toLowerCase() === 'rizelwinhaner@gmail.com' || user.id.includes('dev-admin');
          }
          
          console.log('[DEBUG] User:', user.id, '| Is Admin:', isAdmin);
        }
      } catch (e) { 
        console.error('[DEBUG] Auth error:', e); 
      }
    }

    const mapCommentFields = (row: any) => ({
      ...row,
      content: row.content || row.comment || '',
    });

    if (req.method === 'GET') {
      const pagePath = url.searchParams.get('page_path');
      const sort = url.searchParams.get('sort') || 'newest';
      const limit = parseInt(url.searchParams.get('limit') || '50', 10);
      const offset = parseInt(url.searchParams.get('offset') || '0', 10);

      if (!pagePath) return new Response(JSON.stringify({ success: false, error: 'page_path required' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

      let orderColumn = 'created_at';
      let orderDirection = 'desc';
      if (sort === 'oldest') orderDirection = 'asc';
      else if (sort === 'most_liked') orderColumn = 'likes_count';

      const { data: rootComments, error: rootError } = await supabase
        .from('article_comments')
        .select('*')
        .eq('page_path', pagePath)
        .is('parent_id', null)
        .order(orderColumn, { ascending: orderDirection === 'asc' })
        .range(offset, offset + limit - 1);

      if (rootError) throw rootError;

      let allReplies = [];
      if (rootComments && rootComments.length > 0) {
        const rootIds = rootComments.map((c: any) => c.id);
        const { data: repliesData } = await supabase
          .from('article_comments')
          .select('*')
          .in('parent_id', rootIds)
          .order('created_at', { ascending: true });
        allReplies = repliesData || [];
      }

      const repliesByParent = new Map();
      allReplies.forEach((reply: any) => {
        if (!repliesByParent.has(reply.parent_id)) repliesByParent.set(reply.parent_id, []);
        repliesByParent.get(reply.parent_id).push(reply);
      });

      const buildReplies = (parentId: string, depth = 0) => {
        const replies = repliesByParent.get(parentId) || [];
        return replies.filter((r: any) => {
           if (r.is_deleted || r.status === 'deleted') return false; 
           if ((r.status === 'hidden' || r.status === 'spam') && r.author_id !== user?.id && !isAdmin) return false;
           return true;
        }).map((reply: any) => ({
          ...mapCommentFields(reply),
          has_liked: false, 
          replies: depth < 10 ? buildReplies(reply.id, depth + 1) : [],
        }));
      };

      const filteredRoot = (rootComments || []).filter((c: any) => {
        if (c.is_deleted || c.status === 'deleted') return false;
        if ((c.status === 'hidden' || c.status === 'spam') && c.author_id !== user?.id && !isAdmin) return false;
        return true;
      });

      const nestedComments = filteredRoot.map((comment: any) => ({
        ...mapCommentFields(comment),
        has_liked: false,
        replies: buildReplies(comment.id),
      }));

      return new Response(JSON.stringify({ success: true, data: nestedComments, hasMore: filteredRoot.length === limit }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    if (req.method === 'POST') {
      const body = await req.json();
      const { page_path, content, user_name, parent_id } = body;

      if (!page_path || !content) return new Response(JSON.stringify({ success: false, error: 'Missing fields' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      if (content.trim().length < 3) return new Response(JSON.stringify({ success: false, error: 'Min 3 chars' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

      let authorName = user_name?.trim() || 'Anonymous';
      let authorEmail = user?.email || null;
      let authorAvatar = user?.user_metadata?.avatar_url || null;
      let currentSessionToken = sessionToken;

      if (user) {
        const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user.id);
        if (isValidUUID) {
          const { data: profile } = await supabase.from('profiles').select('full_name, avatar_url').eq('id', user.id).single();
          authorName = profile?.full_name || user.email?.split('@')[0] || 'User';
          authorAvatar = profile?.avatar_url || authorAvatar;
        } else {
          authorName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Dev Admin';
        }
      } else {
        if (!currentSessionToken) {
          currentSessionToken = uuidv4();
        }
      }

      const insertData: Record<string, any> = {
        page_path,
        content,
        author_id: user?.id || null,
        user_id: user?.id || null,
        user_name: authorName,
        user_email: authorEmail,
        user_avatar: authorAvatar,
        parent_id: parent_id || null,
        status: 'approved',
        is_admin: isAdmin,
        is_anonymous: !user,
        session_token: currentSessionToken,
      };

      const { data: newComment, error: insertError } = await supabase
        .from('article_comments')
        .insert(insertData)
        .select()
        .single();

      if (insertError) throw insertError;

      const responseHeaders = { ...corsHeaders, 'Content-Type': 'application/json' };
      if (!user && currentSessionToken) {
        responseHeaders['x-set-session-token'] = currentSessionToken;
      }

      return new Response(
        JSON.stringify({ success: true, data: mapCommentFields(newComment) }),
        { headers: responseHeaders }
      );
    }

    if (req.method === 'PATCH') {
      if (!commentId) return new Response(JSON.stringify({ success: false, error: 'ID required' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

      const body = await req.json();
      const { action, value, hard_delete } = body;

      const { data: existingComment } = await supabase.from('article_comments').select('*').eq('id', commentId).single();
      if (!existingComment) return new Response(JSON.stringify({ success: false, error: 'Not found' }), { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

      const isOwner = existingComment.author_id === user?.id;
      const isAnonymousOwner = !user && existingComment.session_token === sessionToken;
      const canModify = isAdmin || isOwner || isAnonymousOwner;

      if (!canModify) {
        return new Response(JSON.stringify({ success: false, error: 'Forbidden: You do not own this comment' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      if (action === 'delete' && hard_delete === true) {
        if (!isAdmin) return new Response(JSON.stringify({ success: false, error: 'Only admin can hard delete' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
        
        await supabase.from('article_comments').delete().eq('id', commentId);
        return new Response(JSON.stringify({ success: true, message: 'Permanently deleted' }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      let updateData: any = {};
      if (action === 'pin') updateData = { is_pinned: value ?? true };
      else if (action === 'highlight') updateData = { is_highlighted: value ?? true };
      else if (action === 'approve') updateData = { status: 'approved', is_deleted: false };
      else if (action === 'delete') {
        updateData = { is_deleted: true, status: 'deleted', deleted_at: new Date().toISOString() };
      }

      const { data: updatedComment, error } = await supabase
        .from('article_comments')
        .update(updateData)
        .eq('id', commentId)
        .select()
        .single();

      if (error) throw error;

      return new Response(JSON.stringify({ success: true, data: mapCommentFields(updatedComment) }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ success: false, error: 'Not implemented' }), { status: 501, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  } catch (error) {
    console.error('[Edge Function Error]:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return new Response(JSON.stringify({ success: false, error: message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});