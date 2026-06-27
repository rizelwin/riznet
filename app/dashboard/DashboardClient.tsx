"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/app/providers/AuthProvider";
import { GlassCard } from "./_components/cards/GlassCard";
import { EmptyState } from "./_components/cards/EmptyState";
import { RecentReviews } from "./_components/tables/RecentReviews";
import { ActiveServices } from "./_components/tables/ActiveServices";
import { EngagementChart } from "./_components/charts/EngagementChart";
import { ActivityFeed } from "./_components/widgets/ActivityFeed";
import { SystemStatus } from "./_components/widgets/SystemStatus";
import { PageHeader } from "./_components/layout/PageHeader";
import {
  BarChart3, TrendingUp, Calendar, Clock, Zap, Activity, ArrowUpRight, 
  ArrowDownRight, Star, LucideIcon, DollarSign, Wrench, User,
  LayoutDashboard, Loader2, RefreshCw,
} from "lucide-react";


interface Review { 
  id: string; 
  userName: string; 
  rating: number; 
  comment: string; 
  service: string; 
  timeAgo: string; 
  status: "approved" | "pending" | "rejected"; 
}

interface Service { 
  id: string; 
  customer: string; 
  device: string; 
  issue: string; 
  technician: string; 
  location: string; 
  status: "pending" | "in-progress" | "completed" | "cancelled"; 
  priority: "low" | "medium" | "high" | "urgent"; 
  startedAt: string; 
  eta: string; 
}

interface EngagementPoint { 
  label: string; 
  value: number; 
  secondary?: number; 
}

interface QuickStats { 
  todayVisitors: number; 
  weekVisitors: number; 
  avgResponseTime: string; 
  completionRate: number; 
  totalRevenue: number; 
}

interface DashboardData { 
  recentReviews: Review[]; 
  activeServices: Service[]; 
  engagementData: EngagementPoint[]; 
  quickStats: QuickStats; 
  recentActivity: any[]; 
}

type TimeRange = "7d" | "30d" | "90d";
type ColorVariant = "blue" | "green" | "purple" | "orange";

// ==================== HELPER FUNCTIONS ====================

function formatTimeAgo(dateString: string): string { 
  const date = new Date(dateString); 
  const now = new Date(); 
  const diffMs = now.getTime() - date.getTime(); 
  const diffMins = Math.floor(diffMs / 60000); 
  const diffHours = Math.floor(diffMs / 3600000); 
  const diffDays = Math.floor(diffMs / 86400000); 
  
  if (diffMins < 1) return "Just now"; 
  if (diffMins < 60) return `${diffMins} min ago`; 
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`; 
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`; 
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }); 
}

function mapDbReviewToReview(dbReview: any): Review { 
  return { 
    id: dbReview.id, 
    userName: dbReview.user_name || "Anonymous", 
    rating: dbReview.rating || 5, 
    comment: dbReview.comment || dbReview.review_text || "", 
    service: dbReview.device_type || "Service", 
    timeAgo: formatTimeAgo(dbReview.created_at), 
    status: dbReview.status || "pending",
  }; 
}

function mapDbServiceToService(dbService: any): Service { 
  const startedAt = new Date(dbService.created_at); 
  const eta = new Date(startedAt.getTime() + 2 * 60 * 60 * 1000);
  
  return { 
    id: dbService.id, 
    customer: dbService.customer_name || "Customer", 
    device: dbService.device_model || dbService.device_type || "Device", 
    issue: dbService.issue_description || "No description", 
    technician: dbService.technician?.name || "Unassigned", 
    location: dbService.location || "Unknown", 
    status: dbService.status || "pending", 
    priority: dbService.priority || "medium", 
    startedAt: startedAt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }), 
    eta: eta.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }),
  }; 
}

// ==================== MAIN COMPONENT ====================

export function DashboardClient({ 
  devMode = false,
}: { devMode?: boolean }) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const auth = useAuth();
  
  const userId = auth.user?.id || "";
  const role = (auth.user?.user_metadata as any)?.role || "customer";
  const isAdmin = role === 'admin' || role === 'super_admin';
  
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>("7d");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (devMode) return;
    
    if (!auth.loading && !auth.user) {
      router.replace("/login?redirect=/dashboard");
    }
  }, [auth.loading, auth.user, router, devMode]);

  const fetchDashboardData = useCallback(async (manual = false) => {
    if (!userId) return;
    
    try {
      if (manual) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      let startDate: Date;
      switch (timeRange) {
        case "30d": startDate = monthAgo; break;
        case "90d": startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000); break;
        default: startDate = weekAgo; break;
      }

      let servicesQuery = supabase
        .from("services")
        .select(`*, technician:profiles!technician_id(name)`);
      
      if (isAdmin) {
        servicesQuery = servicesQuery
          .in("status", ["pending", "in-progress"])
          .order("created_at", { ascending: false })
          .limit(5);
      } else {
        servicesQuery = servicesQuery
          .eq("customer_id", userId)
          .in("status", ["pending", "in-progress"])
          .order("created_at", { ascending: false })
          .limit(5);
      }

      const [
        { data: reviewsData, error: reviewsError },
        { data: servicesData, error: servicesError },
        { data: activityData, error: activityError },
      ] = await Promise.all([
        supabase
          .from("reviews")
          .select("*")
          .eq("is_deleted", false)
          .order("created_at", { ascending: false })
          .limit(5),
        servicesQuery,
        supabase
          .from("audit_logs")
          .select("*, profiles(name, email)")
          .order("created_at", { ascending: false })
          .limit(10),
      ]);

      if (reviewsError) console.warn("[Dashboard] Reviews error:", reviewsError.message);
      if (servicesError) console.warn("[Dashboard] Services error:", servicesError.message);
      if (activityError) console.warn("[Dashboard] Activity error:", activityError.message);

      let analyticsData: any[] = [];
      let todayVisitorsCount = 0;
      let weekVisitorsCount = 0;
      let allServices: any[] = [];

      if (isAdmin) {
        const [
          { data: aData },
          { count: tCount },
          { count: wCount },
          { data: sData },
        ] = await Promise.all([
          supabase
            .from("analytics")
            .select("created_at, event_type")
            .gte("created_at", startDate.toISOString())
            .order("created_at", { ascending: true }),
          supabase
            .from("analytics")
            .select("*", { count: "exact", head: true })
            .gte("created_at", todayStart.toISOString()),
          supabase
            .from("analytics")
            .select("*", { count: "exact", head: true })
            .gte("created_at", weekAgo.toISOString()),
          supabase
            .from("services")
            .select("status, price, created_at")
            .gte("created_at", monthAgo.toISOString()),
        ]);

        analyticsData = aData || [];
        todayVisitorsCount = tCount || 0;
        weekVisitorsCount = wCount || 0;
        allServices = sData || [];
      }

      const recentReviews = (reviewsData || []).map(mapDbReviewToReview);
      const activeServices = (servicesData || []).map(mapDbServiceToService);
      const engagementData: EngagementPoint[] = [];
      
      if (analyticsData.length > 0) {
        const dayMap = new Map<string, { views: number; conversions: number }>();
        
        analyticsData.forEach((item) => {
          const date = new Date(item.created_at);
          const dayKey = date.toLocaleDateString("en-US", { weekday: "short" });
          
          if (!dayMap.has(dayKey)) {
            dayMap.set(dayKey, { views: 0, conversions: 0 });
          }
          
          const dayData = dayMap.get(dayKey)!;
          
          if (item.event_type === "page_view") {
            dayData.views++;
          } else if (item.event_type === "conversion") {
            dayData.conversions++;
          }
        });
        
        dayMap.forEach((value, key) => {
          engagementData.push({ 
            label: key, 
            value: value.views, 
            secondary: value.conversions,
          });
        });
      }

      const completedServices = allServices.filter((s) => s.status === "completed");
      const totalServices = allServices.length;
      const completionRate = totalServices > 0 
        ? Math.round((completedServices.length / totalServices) * 100) 
        : 0;
      
      const totalRevenue = completedServices.reduce((sum, s) => {
        const price = parseFloat(s.price || "0");
        return sum + (isNaN(price) ? 0 : price);
      }, 0);

      setData({
        recentReviews,
        activeServices,
        engagementData,
        quickStats: {
          todayVisitors: todayVisitorsCount,
          weekVisitors: weekVisitorsCount,
          avgResponseTime: "8 min",
          completionRate,
          totalRevenue,
        },
        recentActivity: activityData || [],
      });
      
      setLastUpdated(new Date());
    } catch (err) {
      console.error("[Dashboard] Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [timeRange, supabase, isAdmin, userId]);

  useEffect(() => {
    if (userId && !auth.loading) {
      fetchDashboardData();
      const interval = setInterval(() => fetchDashboardData(), 30000);
      return () => clearInterval(interval);
    }
  }, [fetchDashboardData, userId, auth.loading]);

  useEffect(() => {
    if (!userId || auth.loading) return;

    const reviewsChannel = supabase
      .channel('dashboard-reviews')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'reviews' },
        () => fetchDashboardData()
      )
      .subscribe();

    const servicesChannel = supabase
      .channel('dashboard-services')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'services' },
        () => fetchDashboardData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(reviewsChannel);
      supabase.removeChannel(servicesChannel);
    };
  }, [userId, auth.loading, supabase, fetchDashboardData]);

  const handleManualRefresh = async () => {
    await fetchDashboardData(true);
  };

  if (auth.loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-500" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Memverifikasi sesi...
          </p>
        </div>
      </div>
    );
  }

  if (!auth.user && !devMode) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-500" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div 
              key={i} 
              className="h-32 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 animate-pulse" 
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-80 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 animate-pulse" />
          <div className="h-80 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <GlassCard className="text-center py-12">
        <EmptyState 
          icon={Activity} 
          title="Failed to Load" 
          description={error} 
        />
        <button
          onClick={handleManualRefresh}
          className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Retry
        </button>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <PageHeader
            title={isAdmin ? "Admin Dashboard" : "My Dashboard"}
            description={isAdmin 
              ? "Monitor your business performance and manage operations" 
              : "Track your services and account activity"
            }
            icon={<LayoutDashboard className="text-blue-500" size={24} />}
            badge={devMode ? "DEV MODE" : undefined}
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-all disabled:opacity-50"
            aria-label="Refresh data"
            title="Refresh data"
          >
            <RefreshCw 
              className={`h-4 w-4 text-slate-600 dark:text-slate-400 ${
                isRefreshing ? 'animate-spin' : ''
              }`} 
            />
          </button>
          
          {lastUpdated && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Live • {lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isAdmin ? (
          <>
            <QuickStatCard icon={Activity} label="Today's Visitors" value={data?.quickStats.todayVisitors ?? 0} trend={12} color="blue" />
            <QuickStatCard icon={TrendingUp} label="This Week" value={data?.quickStats.weekVisitors ?? 0} trend={8} color="green" />
            <QuickStatCard icon={Clock} label="Avg Response" value={data?.quickStats.avgResponseTime ?? "8 min"} trend={-5} color="purple" />
            <QuickStatCard icon={Zap} label="Completion Rate" value={`${data?.quickStats.completionRate ?? 0}%`} trend={3} color="orange" />
          </>
        ) : (
          <>
            <QuickStatCard icon={Wrench} label="My Active Services" value={data?.activeServices.length ?? 0} trend={0} color="blue" />
            <QuickStatCard icon={Star} label="My Reviews" value={data?.recentReviews.length ?? 0} trend={0} color="purple" />
            <QuickStatCard icon={Clock} label="Avg Response" value="8 min" trend={0} color="green" />
            <QuickStatCard icon={User} label="Account Status" value="Active" trend={0} color="orange" />
          </>
        )}
      </div>

      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Total Revenue (30 days)
                </p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white font-mono">
                  Rp {(data?.quickStats.totalRevenue ?? 0).toLocaleString("id-ID")}
                </h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                <DollarSign className="text-white" size={24} />
              </div>
            </div>
          </GlassCard>
          
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  Global Active Services
                </p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white font-mono">
                  {data?.activeServices.length ?? 0}
                </h3>
              </div>
              <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg">
                <Wrench className="text-white" size={24} />
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GlassCard className="h-full">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BarChart3 className="text-blue-500" size={24} />
                    Engagement Analytics
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Track your website performance over time
                  </p>
                </div>
                <div className="flex gap-2">
                  {(["7d", "30d", "90d"] as const).map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        timeRange === range
                          ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                      }`}
                    >
                      {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
                    </button>
                  ))}
                </div>
              </div>
              
              {data?.engagementData && data.engagementData.length > 0 ? (
                <EngagementChart data={data.engagementData} />
              ) : (
                <EmptyState icon={BarChart3} title="No Analytics Data" description="Analytics data will appear here once you have traffic." />
              )}
            </GlassCard>
          </div>
          
          <GlassCard className="h-full">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="text-purple-500" size={24} />
                Recent Activity
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Latest actions on your platform
              </p>
            </div>
            <ActivityFeed activities={data?.recentActivity || []} />
          </GlassCard>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {isAdmin ? "Recent Reviews" : "My Recent Reviews"}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isAdmin ? "Latest customer feedback" : "Your latest feedback"}
              </p>
            </div>
            {isAdmin && (
              <Link href="/dashboard/reviews" className="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1">
                View all <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
          
          {data?.recentReviews && data.recentReviews.length > 0 ? (
            <RecentReviews reviews={data.recentReviews} />
          ) : (
            <EmptyState icon={Star} title="No Reviews Yet" description="Reviews will appear here." />
          )}
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {isAdmin ? "Active Services" : "My Active Services"}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isAdmin ? "Currently ongoing repairs" : "Your ongoing repairs"}
              </p>
            </div>
            {isAdmin && (
              <Link href="/dashboard/services" className="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1">
                View all <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
          
          {data?.activeServices && data.activeServices.length > 0 ? (
            <ActiveServices services={data.activeServices} />
          ) : (
            <EmptyState icon={Zap} title="No Active Services" description="Active service requests will appear here." />
          )}
        </GlassCard>
      </div>

      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">System Status</h3>
              <p className="text-xs text-slate-500 mt-0.5">Real-time monitoring</p>
            </div>
            <SystemStatus />
          </GlassCard>
          
          <GlassCard>
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Info</h3>
              <p className="text-xs text-slate-500 mt-0.5">Dashboard statistics</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
                <span className="text-sm text-slate-600 dark:text-slate-400">Total Reviews</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {data?.recentReviews.length ?? 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
                <span className="text-sm text-slate-600 dark:text-slate-400">Completion Rate</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {data?.quickStats.completionRate ?? 0}%
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}

// ==================== SUB-COMPONENTS ====================

const STAT_COLOR_CLASSES: Record<ColorVariant, string> = {
  blue: "from-blue-500 to-cyan-500",
  green: "from-green-500 to-emerald-500",
  purple: "from-purple-500 to-pink-500",
  orange: "from-orange-500 to-amber-500",
};

function QuickStatCard({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  color 
}: { 
  icon: LucideIcon; 
  label: string; 
  value: string | number; 
  trend: number; 
  color: ColorVariant;
}) {
  return (
    <GlassCard className="group hover:scale-[1.02] transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 rounded-xl bg-gradient-to-br ${STAT_COLOR_CLASSES[color]} shadow-lg`}>
          <Icon className="text-white" size={20} />
        </div>
        {trend !== 0 && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
            trend > 0 
              ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20" 
              : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
          }`}>
            {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">{value}</p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
          {label}
        </p>
      </div>
    </GlassCard>
  );
}