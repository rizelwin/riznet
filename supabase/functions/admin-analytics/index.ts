import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { requireAdmin } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    await requireAdmin(req);
    const admin = createAdminClient();
    const { timeRange = '7d' } = await req.json();

    const now = new Date();
    let startDate: Date;
    let previousStartDate: Date;

    switch (timeRange) {
      case "30d":
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        previousStartDate = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
        break;
      case "90d":
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        previousStartDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        previousStartDate = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    }

    // Fetch all data in parallel
    const [
      usersResult,
      reviewsResult,
      commentsResult,
      servicesResult,
      analyticsResult,
      previousUsersResult,
      previousReviewsResult,
      previousCommentsResult,
      previousServicesResult,
      previousAnalyticsResult,
    ] = await Promise.allSettled([
      admin.from("profiles").select("*", { count: "exact", head: true }),
      admin.from("reviews").select("*", { count: "exact", head: true }).eq("is_deleted", false),
      admin.from("comments").select("*", { count: "exact", head: true }).eq("is_deleted", false),
      admin.from("service_bookings").select("*", { count: "exact", head: true }).in("status", ["pending", "in_progress"]),
      admin.from("analytics").select("*").gte("created_at", startDate.toISOString()).order("created_at", { ascending: true }),
      admin.from("profiles").select("*", { count: "exact", head: true }).lte("created_at", previousStartDate.toISOString()),
      admin.from("reviews").select("*", { count: "exact", head: true }).eq("is_deleted", false).lte("created_at", previousStartDate.toISOString()),
      admin.from("comments").select("*", { count: "exact", head: true }).eq("is_deleted", false).lte("created_at", previousStartDate.toISOString()),
      admin.from("service_bookings").select("*", { count: "exact", head: true }).in("status", ["pending", "in_progress"]).lte("created_at", previousStartDate.toISOString()),
      admin.from("analytics").select("*").gte("created_at", previousStartDate.toISOString()).lt("created_at", startDate.toISOString()).order("created_at", { ascending: true }),
    ]);

    // Helper functions
    const getCount = (result: any) => result.status === "fulfilled" && result.value?.count ? result.value.count : 0;
    const calculateGrowth = (current: number, previous: number) => {
      if (previous === 0) return current > 0 ? 100 : 0;
      return Math.round(((current - previous) / previous) * 100);
    };

    // Calculate metrics
    const totalUsers = getCount(usersResult);
    const totalReviews = getCount(reviewsResult);
    const totalComments = getCount(commentsResult);
    const activeServices = getCount(servicesResult);

    const previousUsers = getCount(previousUsersResult);
    const previousReviews = getCount(previousReviewsResult);
    const previousComments = getCount(previousCommentsResult);
    const previousServices = getCount(previousServicesResult);

    const userGrowth = calculateGrowth(totalUsers, previousUsers);
    const reviewGrowth = calculateGrowth(totalReviews, previousReviews);
    const commentGrowth = calculateGrowth(totalComments, previousComments);
    const serviceGrowth = calculateGrowth(activeServices, previousServices);

    // Analytics data processing
    const analyticsData = analyticsResult.status === "fulfilled" ? analyticsResult.value?.data || [] : [];
    const previousAnalyticsData = previousAnalyticsResult.status === "fulfilled" ? previousAnalyticsResult.value?.data || [] : [];

    const totalClicks = analyticsData.reduce((sum: number, item: any) => sum + (item.clicks || 0), 0);
    const totalImpressions = analyticsData.reduce((sum: number, item: any) => sum + (item.impressions || 0), 0);
    const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
    const avgPosition = analyticsData.length > 0 
      ? analyticsData.reduce((sum: number, item: any) => sum + (item.position || 10), 0) / analyticsData.length 
      : 10;

    const previousClicks = previousAnalyticsData.reduce((sum: number, item: any) => sum + (item.clicks || 0), 0);
    const previousImpressions = previousAnalyticsData.reduce((sum: number, item: any) => sum + (item.impressions || 0), 0);
    const previousCTR = previousImpressions > 0 ? (previousClicks / previousImpressions) * 100 : 0;
    const previousPosition = previousAnalyticsData.length > 0
      ? previousAnalyticsData.reduce((sum: number, item: any) => sum + (item.position || 10), 0) / previousAnalyticsData.length
      : 10;

    const clicksGrowth = calculateGrowth(totalClicks, previousClicks);
    const impressionsGrowth = calculateGrowth(totalImpressions, previousImpressions);
    const ctrGrowth = calculateGrowth(avgCTR, previousCTR);
    const positionGrowth = previousPosition > avgPosition ? Math.round(((previousPosition - avgPosition) / previousPosition) * 100) : 0;

    // Performance data
    const performanceMap = new Map<string, { clicks: number; impressions: number }>();
    analyticsData.forEach((item: any) => {
      const dateKey = new Date(item.created_at).toISOString().split('T')[0];
      if (!performanceMap.has(dateKey)) performanceMap.set(dateKey, { clicks: 0, impressions: 0 });
      const dayData = performanceMap.get(dateKey)!;
      dayData.clicks += item.clicks || 0;
      dayData.impressions += item.impressions || 0;
    });

    const performanceData = Array.from(performanceMap.entries())
      .map(([date, data]) => ({
        date,
        clicks: data.clicks,
        impressions: data.impressions,
        ctr: data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0,
        position: 10,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    // Device data
    const deviceMap = new Map<string, { clicks: number; impressions: number }>();
    analyticsData.forEach((item: any) => {
      const deviceType = item.device_type || "Desktop";
      if (!deviceMap.has(deviceType)) deviceMap.set(deviceType, { clicks: 0, impressions: 0 });
      const deviceData = deviceMap.get(deviceType)!;
      deviceData.clicks += item.clicks || 0;
      deviceData.impressions += item.impressions || 0;
    });

    const deviceData = Array.from(deviceMap.entries()).map(([label, data]) => ({
      label,
      clicks: data.clicks,
      impressions: data.impressions,
      icon: label,
      color: label === "Mobile" ? "from-purple-500 to-pink-500" : label === "Tablet" ? "from-amber-500 to-orange-500" : "from-blue-500 to-cyan-500",
    }));

    // Traffic sources
    const sourceMap = new Map<string, number>();
    analyticsData.forEach((item: any) => {
      const source = item.referrer || "Direct";
      sourceMap.set(source, (sourceMap.get(source) || 0) + 1);
    });

    const totalVisitors = Array.from(sourceMap.values()).reduce((sum, val) => sum + val, 0);
    const trafficSources = Array.from(sourceMap.entries())
      .map(([source, visitors]) => ({
        source,
        visitors,
        percentage: totalVisitors > 0 ? Math.round((visitors / totalVisitors) * 100) : 0,
        color: "from-slate-500 to-slate-600",
      }))
      .sort((a, b) => b.visitors - a.visitors);

    // Top pages
    const pageMap = new Map<string, { clicks: number; impressions: number }>();
    analyticsData.forEach((item: any) => {
      if (item.page_url) {
        if (!pageMap.has(item.page_url)) pageMap.set(item.page_url, { clicks: 0, impressions: 0 });
        const pageData = pageMap.get(item.page_url)!;
        pageData.clicks += item.clicks || 0;
        pageData.impressions += item.impressions || 0;
      }
    });

    const topPages = Array.from(pageMap.entries())
      .map(([path, pageData]) => ({
        path,
        clicks: pageData.clicks,
        impressions: pageData.impressions,
        ctr: pageData.impressions > 0 ? (pageData.clicks / pageData.impressions) * 100 : 0,
        position: 5,
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 10);

    // Top queries
    const queryMap = new Map<string, { clicks: number; impressions: number }>();
    analyticsData.forEach((item: any) => {
      if (item.query) {
        if (!queryMap.has(item.query)) queryMap.set(item.query, { clicks: 0, impressions: 0 });
        const queryData = queryMap.get(item.query)!;
        queryData.clicks += item.clicks || 0;
        queryData.impressions += item.impressions || 0;
      }
    });

    const topQueries = Array.from(queryMap.entries())
      .map(([query, queryData]) => ({
        query,
        clicks: queryData.clicks,
        impressions: queryData.impressions,
        ctr: queryData.impressions > 0 ? (queryData.clicks / queryData.impressions) * 100 : 0,
        position: 5,
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 10);

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          totalUsers,
          totalReviews,
          totalComments,
          activeServices,
          totalClicks,
          totalImpressions,
          avgCTR,
          avgPosition,
          clicksGrowth,
          impressionsGrowth,
          ctrGrowth,
          positionGrowth,
          userGrowth,
          reviewGrowth,
          commentGrowth,
          serviceGrowth,
          performanceData,
          deviceData,
          trafficSources,
          topPages,
          topQueries,
        },
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});