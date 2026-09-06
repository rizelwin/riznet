import { z } from 'https://esm.sh/zod@3.24.1';
import { createAdminClient } from '../_shared/supabase.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

async function getUser(req: Request) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return null;
  
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );
    
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;
    return user;
  } catch (err) {
    console.warn('[getUser] Auth error:', err);
    return null;
  }
}

function getIpHash(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  const realIp = req.headers.get('x-real-ip');
  const cfIp = req.headers.get('cf-connecting-ip');
  
  const ip = forwarded?.split(',')[0]?.trim() || realIp || cfIp || 'unknown';
  
  let hash = 0;
  const str = ip + '-' + Date.now();
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  return 'ip-' + Math.abs(hash).toString(16).padStart(16, '0');
}

async function safeQuery<T = any>(
  queryFn: () => Promise<{ data: T | null; error: any }>
): Promise<T | null> {
  try {
    const { data, error } = await queryFn();
    if (error) {
      console.warn('[safeQuery] Error:', error.message);
      return null;
    }
    return data;
  } catch (err: any) {
    console.warn('[safeQuery] Exception:', err?.message || err);
    return null;
  }
}

async function safeCount(
  queryFn: () => Promise<{ count: number | null; error: any }>
): Promise<number> {
  try {
    const { count, error } = await queryFn();
    if (error) return 0;
    return count ?? 0;
  } catch (err: any) {
    console.warn('[safeCount] Exception:', err?.message || err);
    return 0;
  }
}

const ArticleSlugSchema = z.object({ slug: z.string().min(1) });

const ShareArticleSchema = z.object({
  slug: z.string().min(1),
  platform: z.string().optional().default('unknown'),
});

const LikeArticleSchema = z.object({
  slug: z.string().min(1),
  value: z.boolean().optional().default(true),
});

async function handleGetArticleStats(admin: any, payload: any) {
  const p = ArticleSlugSchema.parse(payload);

  try {
    const article = await safeQuery<{ id: string; views?: number; shares?: number }>(() =>
      admin
        .from('articles')
        .select('id, views, shares')
        .eq('slug', p.slug)
        .single()
    );

    if (!article) {
      return { views: 0, shares: 0, likes: 0, comments: 0 };
    }

    const likesCount = await safeCount(() =>
      admin
        .from('article_likes')
        .select('*', { count: 'exact', head: true })
        .eq('article_id', article.id)
    );

    let commentsCount = await safeCount(() =>
      admin
        .from('article_comments')
        .select('*', { count: 'exact', head: true })
        .eq('page_path', `/${p.slug}`)
        .eq('is_deleted', false)
    );

    let sharesCount = await safeCount(() =>
      admin
        .from('article_shares')
        .select('*', { count: 'exact', head: true })
        .eq('article_id', article.id)
    );

    if (sharesCount === 0) {
      sharesCount = article.shares ?? 0;
    }

    return {
      views: article.views ?? 0,
      shares: sharesCount,
      likes: likesCount,
      comments: commentsCount,
    };
  } catch (error: any) {
    console.error('[GET_ARTICLE_STATS] Error:', error);
    return { views: 0, shares: 0, likes: 0, comments: 0 };
  }
}

async function handleIncrementArticleViews(admin: any, payload: any, ipHash: string) {
  const p = ArticleSlugSchema.parse(payload);

  try {
    const article = await safeQuery<{ id: string; views?: number }>(() =>
      admin
        .from('articles')
        .select('id, views')
        .eq('slug', p.slug)
        .single()
    );

    if (!article) {
      throw new Error('Article not found');
    }

    const newViews = (article.views ?? 0) + 1;

    const { error } = await admin
      .from('articles')
      .update({ views: newViews })
      .eq('id', article.id);

    if (error) throw error;

    return { views: newViews, slug: p.slug };
  } catch (error: any) {
    console.error('[INCREMENT_VIEWS] Error:', error);
    throw error;
  }
}

async function handleShareArticle(admin: any, payload: any, ipHash: string) {
  const p = ShareArticleSchema.parse(payload);

  try {
    const article = await safeQuery<{ id: string; shares?: number }>(() =>
      admin
        .from('articles')
        .select('id, shares')
        .eq('slug', p.slug)
        .single()
    );

    if (!article) {
      throw new Error('Article not found');
    }

    const { error: insertError } = await admin
      .from('article_shares')
      .insert({
        article_id: article.id,
        slug: p.slug,
        ip_hash: ipHash,
        share_platform: p.platform,
      });

    if (insertError) {
      console.warn('[SHARE_ARTICLE] Failed to insert to article_shares:', insertError.message);
    }

    const newShares = (article.shares ?? 0) + 1;

    const { error } = await admin
      .from('articles')
      .update({ shares: newShares })
      .eq('id', article.id);

    if (error) throw error;

    return { shares: newShares, slug: p.slug };
  } catch (error: any) {
    console.error('[SHARE_ARTICLE] Error:', error);
    throw error;
  }
}

async function handleLikeArticle(admin: any, payload: any, user: any, ipHash: string) {
  const p = LikeArticleSchema.parse(payload);

  if (!user?.id) {
    throw new Error('Login required to like articles');
  }

  try {
    const article = await safeQuery<{ id: string }>(() =>
      admin
        .from('articles')
        .select('id')
        .eq('slug', p.slug)
        .single()
    );

    if (!article) {
      throw new Error('Article not found');
    }

    const existingLike = await safeQuery<{ id: string }>(() =>
      admin
        .from('article_likes')
        .select('id')
        .eq('article_id', article.id)
        .eq('user_id', user.id)
        .maybeSingle()
    );

    if (p.value) {
      if (!existingLike) {
        const { error } = await admin
          .from('article_likes')
          .insert({
            article_id: article.id,
            slug: p.slug,
            user_id: user.id,
            ip_hash: ipHash,
          });

        if (error && error.code !== '23505') throw error;
      }
    } else {
      if (existingLike) {
        const { error } = await admin
          .from('article_likes')
          .delete()
          .eq('id', existingLike.id);

        if (error) throw error;
      }
    }

    const newCount = await safeCount(() =>
      admin
        .from('article_likes')
        .select('*', { count: 'exact', head: true })
        .eq('article_id', article.id)
    );

    return {
      liked: p.value,
      likes: newCount,
      slug: p.slug,
    };
  } catch (error: any) {
    console.error('[LIKE_ARTICLE] Error:', error);
    throw error;
  }
}

async function handleGetUserArticleVote(admin: any, payload: any, user: any) {
  const p = ArticleSlugSchema.parse(payload);

  if (!user?.id) {
    return { has_liked: false };
  }

  try {
    const article = await safeQuery<{ id: string }>(() =>
      admin
        .from('articles')
        .select('id')
        .eq('slug', p.slug)
        .single()
    );

    if (!article) {
      return { has_liked: false };
    }

    const existingLike = await safeQuery<{ id: string }>(() =>
      admin
        .from('article_likes')
        .select('id')
        .eq('article_id', article.id)
        .eq('user_id', user.id)
        .maybeSingle()
    );

    return {
      has_liked: !!existingLike,
      slug: p.slug,
    };
  } catch (error: any) {
    console.error('[GET_USER_ARTICLE_VOTE] Error:', error);
    return { has_liked: false };
  }
}

type Context = {
  user: any;
  ipHash: string;
  admin: any;
  req: Request;
};

type Route = {
  handler: (ctx: Context, payload: any) => Promise<any>;
  auth?: boolean;
};

const routes: Record<string, Route> = {
  get_article_stats: { handler: (ctx, p) => handleGetArticleStats(ctx.admin, p) },
  increment_article_views: { handler: (ctx, p) => handleIncrementArticleViews(ctx.admin, p, ctx.ipHash) },
  share_article: { handler: (ctx, p) => handleShareArticle(ctx.admin, ShareArticleSchema.parse(p), ctx.ipHash) },
  like_article: { handler: (ctx, p) => handleLikeArticle(ctx.admin, p, ctx.user, ctx.ipHash), auth: true },
  get_user_article_vote: { handler: (ctx, p) => handleGetUserArticleVote(ctx.admin, p, ctx.user), auth: true },
};

Deno.serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  const startTime = Date.now();
  let actionName = 'unknown';

  try {
    let user: any = null;
    try {
      user = await getUser(req);
    } catch {
    }

    const ipHash = getIpHash(req);
    const admin = createAdminClient();

    const ctx: Context = { user, ipHash, admin, req };

    let body: any;
    try {
      body = await req.json();
    } catch {
      throw new Error('Invalid JSON');
    }

    const { action, payload } = body ?? {};
    if (!action || typeof action !== 'string') {
      throw new Error("Missing 'action'");
    }

    actionName = action;
    const route = routes[action];
    
    if (!route) {
      throw new Error(`Unknown action: ${action}`);
    }
    
    if (route.auth && !user) {
      throw new Error('Unauthorized');
    }

    const result = await route.handler(ctx, payload ?? {});
    const duration = Date.now() - startTime;

    console.log(`[OK] ${action} | user=${user?.email || 'anonymous'} | ${duration}ms`);

    return new Response(
      JSON.stringify({ success: true, ...result }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    const duration = Date.now() - startTime;
    const status = error.message === 'Unauthorized' ? 401 
                 : error.message === 'Forbidden' || error.message?.startsWith('Forbidden') ? 403 
                 : 400;

    console.error(`[FAIL] ${actionName} | ${duration}ms | ${error.message}`);

    return new Response(
      JSON.stringify({ 
        error: error.message,
      }),
      { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});