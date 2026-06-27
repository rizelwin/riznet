import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser, checkAdmin, getIpHash } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

// ==================== VALIDATION SCHEMAS ====================

const GetCommentsSchema = z.object({
  page_path: z.string().min(1).startsWith('/'),
  sort: z.enum(['newest', 'oldest', 'most_liked']).default('newest'),
  limit: z.number().int().min(1).max(100).default(20),
  offset: z.number().int().min(0).default(0),
});

const CreateCommentSchema = z.object({
  page_path: z.string().min(1).startsWith('/'),
  content: z.string().min(3).max(2000),
  parent_id: z.string().uuid().nullable().optional(),
  user_name: z.string().min(1).max(50).optional(),
  user_email: z.string().email().optional(),
  user_avatar: z.string().optional(),
  mentions: z.array(z.string()).default([]),
});

const CommentIdSchema = z.object({ comment_id: z.string().uuid() });
const ReviewIdSchema = z.object({ review_id: z.string().uuid() });

const EditCommentSchema = z.object({
  comment_id: z.string().uuid(),
  content: z.string().min(3).max(2000),
});

const DeleteCommentSchema = z.object({
  comment_id: z.string().uuid(),
  hard_delete: z.boolean().default(false),
});

const ToggleCommentSchema = z.object({
  comment_id: z.string().uuid(),
  value: z.boolean(),
});

const ReportCommentSchema = z.object({
  comment_id: z.string().uuid(),
  reason: z.string().min(10).max(500),
});

const VoteReviewSchema = z.object({
  review_id: z.string().uuid(),
  value: z.boolean(),
});

const CreateReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(20),
  device_type: z.string().optional(),
  page_path: z.string().optional().refine((v) => !v || v.startsWith('/')),
  user_name: z.string().max(50).optional(),
});

// ==================== MODERATION LOGIC ====================

const TOXIC_KEYWORDS = [
  'bajingan', 'bangsat', 'anjing', 'kontol', 'memek', 'tolol', 'goblok',
  'idiot', 'stupid', 'fuck', 'shit', 'damn', 'bitch', 'asshole',
  'spam', 'click here', 'free money', 'win prize', 'casino',
];

function isToxicContent(content: string): boolean {
  const lowerContent = content.toLowerCase();
  return TOXIC_KEYWORDS.some((keyword) => lowerContent.includes(keyword));
}

function isDuplicateComment(content: string, recentComments: any[]): boolean {
  const normalized = content.trim().toLowerCase();
  return recentComments.some(
    (comment) => comment.content?.trim().toLowerCase() === normalized
  );
}

function isSpamContent(content: string): boolean {
  const linkCount = (content.match(/https?:\/\//g) || []).length;
  if (linkCount > 3) return true;

  const upperCaseRatio = (content.match(/[A-Z]/g) || []).length / content.length;
  if (upperCaseRatio > 0.7 && content.length > 20) return true;

  const specialCharRatio = (content.match(/[!@#$%^&*()]/g) || []).length / content.length;
  if (specialCharRatio > 0.3) return true;

  return false;
}

async function autoModerateComment(
  admin: any,
  content: string,
  userId: string | null,
  ipHash: string
): Promise<{ is_approved: boolean; is_spam: boolean }> {
  const recentComments = await admin
    .from('comments')
    .select('content, created_at')
    .or(`user_id.eq.${userId},ip_hash.eq.${ipHash}`)
    .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
    .order('created_at', { ascending: false })
    .limit(10);

  const isToxic = isToxicContent(content);
  const isDuplicate = isDuplicateComment(content, recentComments.data || []);
  const isSpam = isSpamContent(content);

  if (isToxic || isSpam) {
    return { is_approved: false, is_spam: true };
  }

  if (isDuplicate) {
    return { is_approved: false, is_spam: true };
  }

  return { is_approved: true, is_spam: false };
}

// ==================== HANDLERS ====================

async function handleGetComments(admin: any, payload: any) {
  const p = GetCommentsSchema.parse(payload);
  const orderCol = p.sort === 'most_liked' ? 'likes_count' : 'created_at';
  const isAsc = p.sort === 'oldest';

  const { data: parents, error, count } = await admin
    .from('comments')
    .select('*', { count: 'exact' })
    .eq('page_path', p.page_path)
    .is('parent_id', null)
    .eq('is_deleted', false)
    .eq('is_spam', false)
    .order('is_pinned', { ascending: false })
    .order(orderCol, { ascending: isAsc })
    .range(p.offset, p.offset + p.limit - 1);

  if (error) throw error;
  if (!parents?.length) return { data: [], total: count ?? 0, hasMore: false };

  const parentIds = parents.map((c: any) => c.id);
  const { data: replies } = await admin
    .from('comments')
    .select('*')
    .in('parent_id', parentIds)
    .eq('is_deleted', false)
    .order('created_at', { ascending: true });

  const map = new Map<string, any[]>();
  replies?.forEach((r: any) => {
    if (!map.has(r.parent_id!)) map.set(r.parent_id!, []);
    map.get(r.parent_id!)!.push(r);
  });

  return {
    data: parents.map((c: any) => ({ ...c, replies: map.get(c.id) ?? [] })),
    total: count ?? 0,
    hasMore: p.offset + p.limit < (count ?? 0),
  };
}

async function handleCreateComment(admin: any, payload: any, user: any, ipHash: string) {
  const p = CreateCommentSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);

  let is_approved = true;
  let is_spam = false;

  if (!isAdmin) {
    const moderation = await autoModerateComment(admin, p.content, user?.id ?? null, ipHash);
    is_approved = moderation.is_approved;
    is_spam = moderation.is_spam;
  }

  let finalUserName = p.user_name ?? 'Anonymous';
  let finalUserAvatar = p.user_avatar ?? null;
  let finalUserEmail = p.user_email ?? null;

  if (isAdmin && user) {
    const { data: profile } = await admin
      .from('profiles')
      .select('name, full_name')
      .eq('id', user.id)
      .single();

    finalUserName = profile?.full_name || profile?.name || finalUserName;
    finalUserEmail = user.email ?? finalUserEmail;
  }

  const { data, error } = await admin
    .from('comments')
    .insert({
      page_path: p.page_path,
      parent_id: p.parent_id ?? null,
      user_id: user?.id ?? null,
      user_name: finalUserName,
      user_email: finalUserEmail,
      user_avatar: finalUserAvatar,
      content: p.content.trim(),
      mentions: p.mentions,
      is_admin: isAdmin,
      is_approved: is_approved,
      is_spam: is_spam,
      ip_hash: ipHash,
    })
    .select()
    .single();

  if (error) throw error;

  // Audit log
  await admin.from('audit_logs').insert({
    user_id: user?.id ?? null,
    action: 'create_comment',
    payload: { id: data.id, isAdmin, auto_approved: is_approved, auto_spam: is_spam },
  });

  return { data, auto_approved: is_approved, auto_spam: is_spam };
}

async function handleLikeComment(admin: any, payload: any, ipHash: string) {
  const p = CommentIdSchema.parse(payload);

  const { data, error } = await admin.rpc('like_comment', {
    p_comment_id: p.comment_id,
    p_ip: ipHash,
  });

  if (error) throw error;
  return { liked: data?.liked ?? false };
}

async function handleEditComment(admin: any, payload: any, user: any) {
  const p = EditCommentSchema.parse(payload);

  const { data: comment } = await admin
    .from('comments')
    .select('user_id')
    .eq('id', p.comment_id)
    .single();

  if (!comment) throw new Error('Comment not found');

  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin && comment.user_id !== user?.id) {
    throw new Error('Forbidden');
  }

  const { data, error } = await admin
    .from('comments')
    .update({
      content: p.content.trim(),
      is_edited: true,
      edited_at: new Date().toISOString(),
    })
    .eq('id', p.comment_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'edit_comment',
    payload: { id: p.comment_id },
  });

  return { data };
}

async function handleDeleteComment(admin: any, payload: any, user: any) {
  const p = DeleteCommentSchema.parse(payload);

  const { data: comment } = await admin
    .from('comments')
    .select('user_id')
    .eq('id', p.comment_id)
    .single();

  if (!comment) throw new Error('Comment not found');

  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin && comment.user_id !== user?.id) {
    throw new Error('Forbidden');
  }

  if (p.hard_delete && isAdmin) {
    await admin.from('comments').delete().eq('id', p.comment_id);
  } else {
    await admin
      .from('comments')
      .update({
        is_deleted: true,
        deleted_at: new Date().toISOString(),
        content: '[Comment deleted]',
      })
      .eq('id', p.comment_id);
  }

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'delete_comment',
    payload: { id: p.comment_id, hard: p.hard_delete },
  });

  return { message: 'Deleted' };
}

async function handlePinComment(admin: any, payload: any, user: any) {
  const p = ToggleCommentSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('comments')
    .update({ is_pinned: p.value })
    .eq('id', p.comment_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'pin_comment',
    payload: p,
  });

  return { data };
}

async function handleHighlightComment(admin: any, payload: any, user: any) {
  const p = ToggleCommentSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('comments')
    .update({ is_highlighted: p.value })
    .eq('id', p.comment_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'highlight_comment',
    payload: p,
  });

  return { data };
}

async function handleReportComment(admin: any, payload: any, user: any) {
  const p = ReportCommentSchema.parse(payload);

  if (user?.id) {
    const { data: existing } = await admin
      .from('comment_reports')
      .select('id')
      .eq('comment_id', p.comment_id)
      .eq('user_id', user.id)
      .maybeSingle();

    if (existing) throw new Error('Already reported');
  }

  const { error } = await admin.from('comment_reports').insert({
    comment_id: p.comment_id,
    user_id: user?.id ?? null,
    reason: p.reason.trim(),
    status: 'pending',
  });

  if (error) {
    if (error.code === '23505') throw new Error('Already reported');
    throw error;
  }

  return { message: 'Reported' };
}

async function handleMarkAsSpam(admin: any, payload: any, user: any) {
  const p = ToggleCommentSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('comments')
    .update({ is_spam: p.value })
    .eq('id', p.comment_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'mark_as_spam',
    payload: p,
  });

  return { data };
}

async function handleVoteReview(admin: any, payload: any, user: any, ipHash: string) {
  const p = VoteReviewSchema.parse(payload);

  if (!ipHash) throw new Error('Sesi tidak valid. Silakan refresh halaman.');

  const { data: review } = await admin
    .from('reviews')
    .select('id')
    .eq('id', p.review_id)
    .eq('is_deleted', false)
    .maybeSingle();

  if (!review) throw new Error('Review tidak ditemukan atau sudah dihapus');

  if (!p.value) {
    await admin
      .from('helpful_votes')
      .delete()
      .match({ review_id: p.review_id, ip_hash: ipHash });
  } else {
    const { data: existing } = await admin
      .from('helpful_votes')
      .select('id')
      .match({ review_id: p.review_id, ip_hash: ipHash })
      .maybeSingle();

    if (!existing) {
      const { error: insertError } = await admin
        .from('helpful_votes')
        .insert({
          review_id: p.review_id,
          ip_hash: ipHash,
          value: p.value,
          user_id: user?.id ?? null,
        });

      if (insertError && insertError.code !== '23505') {
        throw insertError;
      }
    }
  }

  const { count } = await admin
    .from('helpful_votes')
    .select('*', { count: 'exact', head: true })
    .match({ review_id: p.review_id, value: true });

  await admin
    .from('reviews')
    .update({ helpful_count: count ?? 0 })
    .eq('id', p.review_id);

  return { helpful_count: count ?? 0, voted: p.value };
}

async function handleCreateReview(admin: any, payload: any, user: any, ipHash: string) {
  const p = CreateReviewSchema.parse(payload);

  if (!ipHash) throw new Error('Sesi tidak valid. Silakan refresh halaman.');

  const isAdmin = await checkAdminByUser(admin, user);

  // Rate limit check
  if (!isAdmin) {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await admin
      .from('reviews')
      .select('*', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', oneHourAgo);

    if (count && count >= 3) {
      throw new Error('Anda terlalu sering mengirim review. Maksimal 3 review per jam.');
    }
  }

  let userName = sanitizeInput(p.user_name || '');

  if (isAdmin && user) {
    const { data: profile } = await admin
      .from('profiles')
      .select('name, full_name')
      .eq('id', user.id)
      .single();

    userName = profile?.full_name || profile?.name || userName;
  } else if (!user && !userName) {
    throw new Error('Nama wajib diisi untuk tamu');
  }

  if (!userName || userName.length < 2) {
    userName = 'User' + Math.random().toString(36).substring(2, 6);
  }

  if (userName.length > 50) {
    userName = userName.substring(0, 50);
  }

  const commentText = sanitizeInput(p.comment);

  if (!commentText || commentText.length < 20) {
    throw new Error(`Komentar minimal 20 karakter (saat ini: ${commentText?.length || 0})`);
  }

  if (commentText.length > 2000) {
    throw new Error('Komentar maksimal 2000 karakter');
  }

  if (!p.rating || p.rating < 1 || p.rating > 5 || !Number.isInteger(p.rating)) {
    throw new Error('Rating harus antara 1-5');
  }

  const reviewData = {
    user_id: user?.id ?? null,
    user_email: user?.email ?? null,
    user_name: userName,
    rating: p.rating,
    comment: commentText,
    review_text: commentText,
    device_type: p.device_type ?? null,
    page_path: p.page_path ?? null,
    ip_hash: ipHash,
    is_verified: !!user,
    is_admin: isAdmin,
    is_deleted: false,
    helpful_count: 0,
  };

  const { data, error } = await admin
    .from('reviews')
    .insert(reviewData)
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new Error('Review sudah pernah dikirim dari perangkat ini');
    }
    throw error;
  }

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'create_review',
    payload: { id: data.id, isAdmin },
  });

  return { message: 'Review submitted', data };
}

async function handleGetReviewStats(admin: any) {
  const { data: reviews, error } = await admin
    .from('reviews')
    .select('rating, is_verified')
    .eq('is_deleted', false);

  if (error) throw error;

  const total = reviews?.length ?? 0;
  const avg = total > 0 ? reviews!.reduce((s, r) => s + (r.rating || 0), 0) / total : 0;

  return {
    totalReviews: total,
    verifiedReviews: reviews?.filter((r) => r.is_verified).length ?? 0,
    averageRating: Math.round(avg * 10) / 10,
  };
}

async function handleGetPublicReviews(admin: any) {
  const { data, error } = await admin
    .from('reviews')
    .select('id, user_name, rating, comment, device_type, page_path, is_verified, is_admin, created_at, helpful_count')
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) throw error;

  const sanitizedData = (data ?? []).map((review) => ({
    ...review,
    user_name: sanitizeInput(review.user_name) || 'Anonim',
    comment: sanitizeInput(review.comment) || '',
  }));

  return { data: sanitizedData };
}

async function handleDeleteReview(admin: any, payload: any, user: any) {
  const p = ReviewIdSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data: review } = await admin
    .from('reviews')
    .select('id')
    .eq('id', p.review_id)
    .single();

  if (!review) throw new Error('Review not found');

  const { error } = await admin
    .from('reviews')
    .update({
      is_deleted: true,
      deleted_at: new Date().toISOString(),
      comment: '[Review deleted by admin]',
      review_text: '[Review deleted by admin]',
    })
    .eq('id', p.review_id);

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'delete_review',
    payload: { id: p.review_id },
  });

  return { message: 'Review deleted' };
}

async function handleApproveReview(admin: any, payload: any, user: any) {
  const p = ReviewIdSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('reviews')
    .update({
      status: 'approved',
      approved_at: new Date().toISOString(),
      approved_by: user?.id,
    })
    .eq('id', p.review_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'approve_review',
    payload: { id: p.review_id },
  });

  return { data };
}

async function handleRejectReview(admin: any, payload: any, user: any) {
  const p = ReviewIdSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('reviews')
    .update({
      status: 'rejected',
      rejected_at: new Date().toISOString(),
      rejected_by: user?.id,
    })
    .eq('id', p.review_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'reject_review',
    payload: { id: p.review_id },
  });

  return { data };
}

async function handleFeatureReview(admin: any, payload: any, user: any) {
  const p = ToggleCommentSchema.parse(payload);
  const isAdmin = await checkAdminByUser(admin, user);
  if (!isAdmin) throw new Error('Forbidden');

  const { data, error } = await admin
    .from('reviews')
    .update({ is_featured: p.value })
    .eq('id', p.comment_id)
    .select()
    .single();

  if (error) throw error;

  await admin.from('audit_logs').insert({
    user_id: user?.id,
    action: 'feature_review',
    payload: { id: p.comment_id, value: p.value },
  });

  return { data };
}

// ==================== HELPERS ====================

function sanitizeInput(input: string | null | undefined): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

async function checkAdminByUser(admin: any, user: any): Promise<boolean> {
  if (!user) return false;

  const adminEmails = ['rizelwinhaner@gmail.com'];
  if (adminEmails.includes(user.email?.toLowerCase() || '')) {
    return true;
  }

  const { data } = await admin
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  return data?.role === 'admin' || data?.role === 'super_admin';
}

// ==================== ROUTER ====================

type Context = {
  user: any;
  ipHash: string;
  admin: any;
};

type Route = {
  handler: (ctx: Context, payload: any) => Promise<any>;
  auth?: boolean;
};

const routes: Record<string, Route> = {
  get_comments_with_replies: { handler: (ctx, p) => handleGetComments(ctx.admin, p) },
  create_comment: { handler: (ctx, p) => handleCreateComment(ctx.admin, p, ctx.user, ctx.ipHash) },
  like_comment: { handler: (ctx, p) => handleLikeComment(ctx.admin, p, ctx.ipHash) },
  edit_comment: { handler: (ctx, p) => handleEditComment(ctx.admin, p, ctx.user), auth: true },
  delete_comment: { handler: (ctx, p) => handleDeleteComment(ctx.admin, p, ctx.user), auth: true },
  pin_comment: { handler: (ctx, p) => handlePinComment(ctx.admin, p, ctx.user), auth: true },
  highlight_comment: { handler: (ctx, p) => handleHighlightComment(ctx.admin, p, ctx.user), auth: true },
  report_comment: { handler: (ctx, p) => handleReportComment(ctx.admin, p, ctx.user) },
  mark_as_spam: { handler: (ctx, p) => handleMarkAsSpam(ctx.admin, p, ctx.user), auth: true },
  vote_review: { handler: (ctx, p) => handleVoteReview(ctx.admin, p, ctx.user, ctx.ipHash) },
  create_review: { handler: (ctx, p) => handleCreateReview(ctx.admin, p, ctx.user, ctx.ipHash) },
  get_review_stats: { handler: (ctx) => handleGetReviewStats(ctx.admin) },
  get_public_reviews: { handler: (ctx) => handleGetPublicReviews(ctx.admin) },
  delete_review: { handler: (ctx, p) => handleDeleteReview(ctx.admin, p, ctx.user), auth: true },
  approve_review: { handler: (ctx, p) => handleApproveReview(ctx.admin, p, ctx.user), auth: true },
  reject_review: { handler: (ctx, p) => handleRejectReview(ctx.admin, p, ctx.user), auth: true },
  feature_review: { handler: (ctx, p) => handleFeatureReview(ctx.admin, p, ctx.user), auth: true },
};

// ==================== MAIN HANDLER ====================

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    let user: any = null;
    try {
      user = await getUser(req);
    } catch {
      // User not authenticated, continue as anonymous
    }

    const ipHash = getIpHash(req);
    const admin = createAdminClient();

    const ctx: Context = { user, ipHash, admin };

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

    const route = routes[action];
    if (!route) throw new Error(`Unknown action: ${action}`);
    if (route.auth && !user) throw new Error('Unauthorized');

    const result = await route.handler(ctx, payload ?? {});

    return new Response(
      JSON.stringify({ success: true, ...result }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    const status = error.message === 'Unauthorized' ? 401 : error.message === 'Forbidden' ? 403 : 400;

    return new Response(
      JSON.stringify({ error: error.message }),
      { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});