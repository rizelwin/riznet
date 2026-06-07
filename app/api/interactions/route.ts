export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import { SupabaseClient } from '@supabase/supabase-js';

/* ===================== HELPERS ===================== */
function badRequest(msg = "Invalid payload") {
  return NextResponse.json({ error: msg }, { status: 400 });
}

function forbidden() {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function requireAdmin(supabase: SupabaseClient, userId?: string) {
  if (!userId) return false;
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();
  return !error && data?.role === "admin";
}

async function logAudit(
  supabase: SupabaseClient,
  userId: string | null,
  action: string,
  payload: any
) {
  try {
    await supabase.from("audit_logs").insert({ 
      user_id: userId, 
      action, 
      payload 
    });
  } catch (error) {
    console.error("Audit log error:", error);
  }
}

/* ===================== VALIDATION SCHEMAS ===================== */
const CreateCommentSchema = z.object({
  page_path: z.string().min(1).startsWith("/"),
  name: z.string().min(1).max(50),
  comment: z.string().min(3).max(500),
  ip_hash: z.string().min(1),
});

const ReplyCommentSchema = z.object({
  parent_id: z.string().uuid(),
  page_path: z.string().min(1).startsWith("/"),
  name: z.string().min(1).max(50),
  comment: z.string().min(3).max(500),
  ip_hash: z.string().min(1),
});

const LikeCommentSchema = z.object({
  comment_id: z.string().uuid(),
  ip_hash: z.string().min(1),
});

// ⭐ UPDATED: Tambah user_name field
const CreateReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(20),
  device_type: z.string().optional(),
  page_path: z.string().optional().refine((val) => !val || val.startsWith("/"), "Must start with '/'"),
  user_name: z.string().max(50).optional(),
});

const VoteReviewSchema = z.object({
  review_id: z.string().uuid(),
  value: z.boolean(),
  ip_hash: z.string().min(1),
});

const TrackViewSchema = z.object({
  page_path: z.string().min(1).startsWith("/"),
  ip_hash: z.string().min(1),
});

const TrackHelpfulSchema = z.object({
  page_path: z.string().min(1).startsWith("/"),
  value: z.boolean(),
});

const GetCommentsSchema = z.object({
  page_path: z.string().min(1).startsWith("/"),
});

const SendNotificationSchema = z.object({
  target_user_id: z.string().uuid(),
  message: z.string().min(1),
  type: z.enum(["info", "warning", "alert"]),
});

const AdminDeleteCommentSchema = z.object({
  id: z.string().uuid(),
});

const AdminUpdateReviewSchema = z.object({
  id: z.string().uuid(),
  update: z.record(z.unknown()),
});

/* ===================== API ROUTE ===================== */
export async function POST(req: NextRequest) {
  const supabase = await createClient();

  let body: any;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON");
  }

  const { action, payload } = body ?? {};
  if (!action || typeof action !== "string") return badRequest("Missing action");

  const { data: { user } } = await supabase.auth.getUser();

  switch (action) {
    /* ================= COMMENTS ================= */
    case "create_comment": {
      const parsed = CreateCommentSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid comment data");
      const { page_path, name, comment, ip_hash } = parsed.data;

      const { error } = await supabase.from("article_comments").insert({
        page_path,
        name,
        comment,
        ip_hash,
        is_admin: false,
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      await logAudit(supabase, user?.id ?? null, "create_comment", payload);
      return NextResponse.json({ success: true });
    }

    case "reply_comment": {
      const parsed = ReplyCommentSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid reply data");
      const { parent_id, page_path, name, comment, ip_hash } = parsed.data;

      const { error } = await supabase.from("article_comments").insert({
        parent_id,
        page_path,
        name,
        comment,
        ip_hash,
        is_admin: false,
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      await logAudit(supabase, user?.id ?? null, "reply_comment", payload);
      return NextResponse.json({ success: true });
    }

    case "like_comment": {
      const parsed = LikeCommentSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid like data");
      const { comment_id, ip_hash } = parsed.data;

      const { error } = await supabase.rpc("like_comment", {
        p_comment_id: comment_id,
        p_ip: ip_hash,
      });
      if (error) {
        if (error.code === "23505") {
          return NextResponse.json({ error: "Already liked" }, { status: 409 });
        }
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      await logAudit(supabase, user?.id ?? null, "like_comment", payload);
      return NextResponse.json({ success: true });
    }

    case "get_comments": {
      const parsed = GetCommentsSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid page_path");
      const { page_path } = parsed.data;

      const { data, error } = await supabase
        .from("article_comments")
        .select("*")
        .eq("page_path", page_path)
        .eq("is_approved", true)
        .eq("is_deleted", false)
        .order("created_at", { ascending: false });

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, data });
    }

    /* ================= REVIEWS ================= */
    // ⭐ UPDATED: Tidak perlu login, pakai review_text
    case "create_review": {
      const parsed = CreateReviewSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid review data");
      const { rating, comment, device_type, page_path, user_name } = parsed.data;

      // ⭐ Insert dengan mapping ke kolom yang ada di database
      const insertData: any = {
        user_id: user?.id ?? null,
        rating,
        review_text: comment,  // ⭐ PENTING: Pakai review_text bukan comment
        is_verified: true,
      };

      // Tambah kolom opsional kalau ada
      if (user?.email) insertData.user_email = user.email;
      if (user_name) insertData.user_name = user_name;
      if (device_type) insertData.device_type = device_type;
      if (page_path) insertData.page_path = page_path;

      const { error } = await supabase.from("reviews").insert(insertData);
      
      if (error) {
        console.error('Create review error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      if (user?.id) {
        await logAudit(supabase, user.id, "create_review", payload);
      }
      
      return NextResponse.json({ success: true });
    }

    case "get_public_reviews": {
      // ⭐ Map review_text ke comment untuk frontend
      const { data, error } = await supabase
        .from("reviews")
        .select(`
          id,
          user_id,
          user_email,
          user_name,
          rating,
          review_text,
          device_type,
          page_path,
          is_verified,
          created_at
        `)
        .eq("is_verified", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error('Get reviews error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      // ⭐ Transform data: map review_text ke comment
      const transformedData = (data || []).map((review: any) => ({
        id: review.id,
        user_id: review.user_id,
        user_email: review.user_email,
        user_name: review.user_name || 'Pelanggan',
        rating: review.rating,
        comment: review.review_text,  // ⭐ Map review_text ke comment
        device_type: review.device_type,
        page_path: review.page_path,
        is_verified: review.is_verified,
        created_at: review.created_at,
      }));

      return NextResponse.json({ success: true, data: transformedData });
    }

    case "vote_review": {
      const parsed = VoteReviewSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid vote data");
      const { review_id, value, ip_hash } = parsed.data;

      const { error } = await supabase.from("helpful_votes").insert({
        review_id,
        page_path: "/reviews",
        value,
        ip_hash,
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      await logAudit(supabase, user?.id ?? null, "vote_review", payload);
      return NextResponse.json({ success: true });
    }

    /* ================= TRACKING ================= */
    case "track_view": {
      const parsed = TrackViewSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid view data");
      const { page_path, ip_hash } = parsed.data;

      await supabase.from("page_views").insert({ page_path, ip_hash });
      return NextResponse.json({ success: true });
    }

    case "track_helpful": {
      const parsed = TrackHelpfulSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid helpful vote");
      const { page_path, value } = parsed.data;

      await supabase.from("helpful_votes").insert({ page_path, value });
      return NextResponse.json({ success: true });
    }

    /* ================= ADMIN ONLY ================= */
    case "send_notification": {
      if (!(await requireAdmin(supabase, user?.id))) return forbidden();
      const parsed = SendNotificationSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid notification");
      const { target_user_id, message, type } = parsed.data;

      const { error } = await supabase.from("notifications").insert({
        user_id: target_user_id,
        message,
        type,
        read: false,
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      await logAudit(supabase, user?.id ?? null, "send_notification", payload);
      return NextResponse.json({ success: true });
    }

    case "admin_delete_comment": {
      if (!(await requireAdmin(supabase, user?.id))) return forbidden();
      const parsed = AdminDeleteCommentSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid comment ID");
      const { id } = parsed.data;

      const { error } = await supabase.from("article_comments").update({ is_deleted: true }).eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      await logAudit(supabase, user?.id ?? null, "admin_delete_comment", payload);
      return NextResponse.json({ success: true });
    }

    case "admin_list_reviews": {
      if (!(await requireAdmin(supabase, user?.id))) return forbidden();
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ data });
    }

    case "admin_update_review": {
      if (!(await requireAdmin(supabase, user?.id))) return forbidden();
      const parsed = AdminUpdateReviewSchema.safeParse(payload);
      if (!parsed.success) return badRequest("Invalid update payload");
      const { id, update } = parsed.data;

      const { error } = await supabase.from("reviews").update(update).eq("id", id);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      await logAudit(supabase, user?.id ?? null, "admin_update_review", payload);
      return NextResponse.json({ success: true });
    }

    default:
      return badRequest("Unknown action");
  }
}