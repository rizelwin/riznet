import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { requireAdmin } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await requireAdmin(req);
    const admin = createAdminClient();

    // Get all stats in parallel
    const [
      usersResult,
      servicesResult,
      reviewsResult,
      commentsResult,
      subscribersResult,
      feedbackResult,
    ] = await Promise.all([
      admin.from('profiles').select('id', { count: 'exact', head: true }),
      admin.from('service_bookings').select('id', { count: 'exact', head: true }),
      admin.from('reviews').select('id, rating', { count: 'exact' }).eq('is_deleted', false),
      admin.from('comments').select('id', { count: 'exact', head: true }).eq('is_deleted', false),
      admin.from('subscribers').select('id', { count: 'exact', head: true }).is('unsubscribed_at', null),
      admin.from('page_feedback').select('id', { count: 'exact', head: true }),
    ]);

    // Calculate average rating
    const avgRating = reviewsResult.data && reviewsResult.data.length > 0
      ? reviewsResult.data.reduce((sum, r) => sum + (r.rating || 0), 0) / reviewsResult.data.length
      : 0;

    // Get recent activities
    const { data: recentActivities } = await admin
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    // Get pending items
    const [pendingComments, pendingReviews] = await Promise.all([
      admin.from('comments').select('id').eq('is_approved', false).eq('is_deleted', false),
      admin.from('reviews').select('id').eq('status', 'pending').eq('is_deleted', false),
    ]);

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          stats: {
            totalUsers: usersResult.count ?? 0,
            totalServices: servicesResult.count ?? 0,
            totalReviews: reviewsResult.count ?? 0,
            totalComments: commentsResult.count ?? 0,
            totalSubscribers: subscribersResult.count ?? 0,
            totalFeedback: feedbackResult.count ?? 0,
            averageRating: Math.round(avgRating * 10) / 10,
            pendingComments: pendingComments.data?.length ?? 0,
            pendingReviews: pendingReviews.data?.length ?? 0,
          },
          recentActivities: recentActivities || [],
        },
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});