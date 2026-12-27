"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

import { useAuth } from "@/hooks/useAuth";
import type { RealtimeSubscribeStatus } from "@/types";

import { logAdminAccess } from "@/lib/security/audit";

import { GlassCard } from "../_components/cards/GlassCard";
import { PageHeader } from "../_components/layout/PageHeader";

import type { LucideIcon } from "lucide-react";

import {
  Shield,
  ShieldCheck,
  Users,
  Wrench,
  TrendingUp,
  DollarSign,
  Activity,
  Bell,
  MessageSquare,
  Star,
  Settings,
  Database,
  Megaphone,
  ThumbsUp,
  Loader2,
  ArrowUpRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Crown,
  RefreshCw,
  BarChart3,
  FileText,
  Zap,
  Briefcase,
} from "lucide-react";

interface AdminStats {
  totalUsers: number;
  activeServices: number;
  totalRevenue: number;
  pendingReviews: number;
  newComments: number;
  activeAnnouncements: number;
  activeJobs: number;
  totalApplications: number;
}

interface QuickAction {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  badge?: string;
  requiresSuperAdmin?: boolean;
  shortcut?: string;
}

export default function AdminPanelPage() {
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);

  const { user, profile, loading, isAdmin, isSuperAdmin } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeServices: 0,
    totalRevenue: 0,
    pendingReviews: 0,
    newComments: 0,
    activeAnnouncements: 0,
    activeJobs: 0,
    totalApplications: 0,
  });
  const [loadingStats, setLoadingStats] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  const fetchStats = useCallback(async (isManualRefresh = false) => {
    if (!user || !isAdminUser) return;

    try {
      if (isManualRefresh) {
        setRefreshing(true);
      } else {
        setLoadingStats(true);
      }
      setFetchError(null);

      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
      const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

      const [
        usersResult,
        servicesResult,
        revenueResult,
        reviewsResult,
        commentsResult,
        announcementsResult,
        activeJobsResult,
        applicationsResult,
      ] = await Promise.allSettled([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase
          .from("services")
          .select("*", { count: "exact", head: true })
          .in("status", ["pending", "in-progress"]),
        supabase
          .from("services")
          .select("price")
          .eq("status", "completed")
          .gte("created_at", thirtyDaysAgo),
        supabase
          .from("reviews")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),
        supabase
          .from("article_comments")
          .select("*", { count: "exact", head: true })
          .gte("created_at", twentyFourHoursAgo),
        supabase
          .from("announcements")
          .select("*", { count: "exact", head: true })
          .eq("is_active", true),
        supabase
          .from("careers_jobs")
          .select("*", { count: "exact", head: true })
          .eq("is_active", true),
        supabase
          .from("job_applications")
          .select("*", { count: "exact", head: true }),
      ]);

      const getCount = (result: PromiseSettledResult<any>): number => {
        if (result.status === "fulfilled" && !result.value.error) {
          return result.value.count || 0;
        }
        return 0;
      };

      const getData = <T,>(result: PromiseSettledResult<any>): T[] => {
        if (result.status === "fulfilled" && !result.value.error) {
          return (result.value.data as T[]) || [];
        }
        return [];
      };

      const revenueData = getData<{ price?: string | number | null }>(revenueResult);

      const totalRevenue = revenueData.reduce<number>(
        (sum: number, s) => {
          const price = parseFloat(String(s.price || "0"));
          return sum + (isNaN(price) ? 0 : price);
        },
        0
      );

      setStats({
        totalUsers: getCount(usersResult),
        activeServices: getCount(servicesResult),
        totalRevenue,
        pendingReviews: getCount(reviewsResult),
        newComments: getCount(commentsResult),
        activeAnnouncements: getCount(announcementsResult),
        activeJobs: getCount(activeJobsResult),
        totalApplications: getCount(applicationsResult),
      });

      setLastUpdated(new Date());

      if (isManualRefresh) {
        toast.success("Data berhasil di-refresh");
      }
    } catch (error) {
      console.error("[AdminPanel] Error fetching stats:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch stats";
      setFetchError(errorMessage);
      
      if (isManualRefresh) {
        toast.error("Gagal refresh data", {
          description: errorMessage,
        });
      }
    } finally {
      setLoadingStats(false);
      setRefreshing(false);
    }
  }, [user, isAdminUser, supabase]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && user && isAdminUser && profile) {
      logAdminAccess(profile.id, '/dashboard/admin');
    }
  }, [mounted, user, isAdminUser, profile]);

  useEffect(() => {
    if (!loading && !isAdminUser && user) {
      console.log('[AdminPanel] Not admin, redirecting to dashboard');
      toast.error("Akses ditolak", {
        description: "Anda tidak memiliki izin untuk mengakses halaman ini",
      });
      router.replace("/dashboard");
    }
  }, [loading, isAdminUser, user, router]);

  useEffect(() => {
    if (mounted && user && isAdminUser) {
      fetchStats();
    }
  }, [mounted, user, isAdminUser, fetchStats]);

  useEffect(() => {
    if (!mounted || !user || !isAdminUser) return;

    const interval = setInterval(() => {
      fetchStats();
    }, 30000);

    return () => clearInterval(interval);
  }, [mounted, user, isAdminUser, fetchStats]);

  useEffect(() => {
    if (!user || !isAdminUser || !mounted) return;

    const channel = supabase
      .channel("admin-dashboard-stats")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "services" },
        () => {
          console.log('[AdminPanel] Services changed, refreshing...');
          fetchStats();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "reviews" },
        () => {
          console.log('[AdminPanel] Reviews changed, refreshing...');
          fetchStats();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "profiles" },
        () => {
          console.log('[AdminPanel] Profiles changed, refreshing...');
          fetchStats();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "careers_jobs" },
        () => {
          console.log('[AdminPanel] Careers jobs changed, refreshing...');
          fetchStats();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "job_applications" },
        () => {
          console.log('[AdminPanel] Job applications changed, refreshing...');
          fetchStats();
        }
      )
      .subscribe((status: RealtimeSubscribeStatus) => {
        if (status === 'SUBSCRIBED') {
          setRealtimeConnected(true);
          console.log('[AdminPanel] Realtime connected');
        } else if (status === 'CHANNEL_ERROR') {
          setRealtimeConnected(false);
          console.error('[AdminPanel] Realtime channel error');
        } else if (status === 'TIMED_OUT') {
          setRealtimeConnected(false);
          console.warn('[AdminPanel] Realtime timed out');
        } else if (status === 'CLOSED') {
          setRealtimeConnected(false);
          console.log('[AdminPanel] Realtime closed');
        }
      });

    return () => {
      supabase.removeChannel(channel);
      setRealtimeConnected(false);
    };
  }, [user, isAdminUser, mounted, supabase, fetchStats]);

  useEffect(() => {
    if (!mounted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'r') {
        e.preventDefault();
        fetchStats(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mounted, fetchStats]);

  const quickActions: QuickAction[] = useMemo(() => [
    {
      title: "Kelola Pengguna",
      description: "Tambah, edit, atau hapus pengguna",
      icon: Users,
      href: "/dashboard/admin/users",
      color: "from-blue-500 to-cyan-500",
      badge: stats.totalUsers > 0 ? `${stats.totalUsers} users` : undefined,
    },
    {
      title: "Layanan Servis",
      description: "Tracking dan update status servis",
      icon: Wrench,
      href: "/dashboard/admin/services",
      color: "from-green-500 to-emerald-500",
      badge: stats.activeServices > 0 ? `${stats.activeServices} aktif` : undefined,
    },
    {
      title: "Careers & Jobs",
      description: "Edit & Add jobs",
      icon: Briefcase,
      href: "/dashboard/admin/careers",
      color: "from-yellow-500 to-orange-500",
      badge: stats.activeJobs > 0 ? `${stats.activeJobs} aktif` : undefined,
    },
    {
      title: "Reviews & Testimoni",
      description: "Moderasi ulasan pelanggan",
      icon: Star,
      href: "/dashboard/admin/reviews",
      color: "from-yellow-500 to-orange-500",
      badge: stats.pendingReviews > 0 ? `${stats.pendingReviews} pending` : undefined,
    },
    {
      title: "Komentar",
      description: "Moderasi komentar artikel",
      icon: MessageSquare,
      href: "/dashboard/admin/comments",
      color: "from-purple-500 to-pink-500",
      badge: stats.newComments > 0 ? `${stats.newComments} baru` : undefined,
    },
    {
      title: "Analitik",
      description: "Statistik dan performa website",
      icon: TrendingUp,
      href: "/dashboard/admin/analytics",
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "Activity Log",
      description: "Riwayat aktivitas sistem",
      icon: Activity,
      href: "/dashboard/admin/activity",
      color: "from-gray-500 to-slate-500",
    },
    {
      title: "Pengumuman",
      description: "Buat dan kelola pengumuman",
      icon: Megaphone,
      href: "/dashboard/admin/announcements",
      color: "from-red-500 to-rose-500",
      badge: stats.activeAnnouncements > 0 ? `${stats.activeAnnouncements} aktif` : undefined,
    },
    {
      title: "Feedback",
      description: "Lihat feedback dari pengguna",
      icon: ThumbsUp,
      href: "/dashboard/admin/feedback",
      color: "from-teal-500 to-cyan-500",
    },
    {
      title: "Promo & Diskon",
      description: "Kelola promo dan voucher",
      icon: Bell,
      href: "/dashboard/admin/promos",
      color: "from-amber-500 to-orange-500",
    },
    {
      title: "Orders",
      description: "Kelola pesanan dan invoice",
      icon: FileText,
      href: "/dashboard/admin/orders",
      color: "from-sky-500 to-blue-500",
    },
    {
      title: "Database",
      description: "Monitoring dan backup database",
      icon: Database,
      href: "/dashboard/admin/database",
      color: "from-slate-500 to-gray-600",
      requiresSuperAdmin: true,
    },
    {
      title: "Maintenance Mode",
      description: "Aktifkan mode maintenance",
      icon: AlertTriangle,
      href: "/dashboard/admin/maintenance",
      color: "from-red-600 to-red-700",
      requiresSuperAdmin: true,
    },
    {
      title: "Pengaturan Admin",
      description: "Konfigurasi sistem dan preferensi",
      icon: Settings,
      href: "/dashboard/admin/settings",
      color: "from-gray-700 to-gray-900",
      requiresSuperAdmin: true,
    },
  ], [stats]);

  const visibleActions = useMemo(() => {
    return quickActions.filter(action => 
      !action.requiresSuperAdmin || isSuperAdminUser
    );
  }, [quickActions, isSuperAdminUser]);

  const handleManualRefresh = useCallback(() => {
    fetchStats(true);
  }, [fetchStats]);

  if (loading || !mounted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[#00d4aa]" />
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            Memverifikasi akses admin...
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Checking permissions
          </p>
        </div>
      </div>
    );
  }

  if (!isAdminUser) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <PageHeader
            title={isSuperAdminUser ? "Super Admin Panel" : "Admin Panel"}
            description="Kelola sistem, pengguna, dan monitoring RizNet"
            icon={
              isSuperAdminUser ? (
                <Crown className="text-yellow-500" size={24} />
              ) : (
                <Shield className="text-red-500" size={24} />
              )
            }
            badge={isSuperAdminUser ? "SUPER ADMIN" : "ADMIN"}
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <div className={`w-2 h-2 rounded-full ${
              realtimeConnected 
                ? 'bg-green-500 animate-pulse' 
                : 'bg-red-500'
            }`} />
            <span className="text-slate-500 dark:text-slate-400">
              {realtimeConnected ? 'Live' : 'Offline'}
            </span>
          </div>

          {lastUpdated && !loadingStats && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock size={12} />
              <span>{lastUpdated.toLocaleTimeString('id-ID')}</span>
            </div>
          )}

          <button
            onClick={handleManualRefresh}
            disabled={refreshing}
            className="p-2 rounded-lg bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-all disabled:opacity-50"
            aria-label="Refresh data"
            title="Refresh data (Ctrl+R)"
          >
            <RefreshCw 
              className={`w-4 h-4 text-slate-600 dark:text-slate-400 ${
                refreshing ? 'animate-spin' : ''
              }`} 
            />
          </button>
        </div>
      </div>

      {fetchError && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-900 dark:text-red-200">
                Beberapa data gagal dimuat
              </p>
              <p className="text-xs text-red-700 dark:text-red-300 mt-1">
                {fetchError}
              </p>
            </div>
            <button
              onClick={handleManualRefresh}
              className="px-3 py-1 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="group hover:scale-[1.02] transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
              <Users className="text-white" size={20} />
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
              <ArrowUpRight size={12} />
              +12%
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {loadingStats ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                stats.totalUsers.toLocaleString()
              )}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
              Total Pengguna
            </p>
          </div>
        </GlassCard>

        <GlassCard className="group hover:scale-[1.02] transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
              <Wrench className="text-white" size={20} />
            </div>
            {stats.activeServices > 0 && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Clock size={12} />
                Aktif
              </div>
            )}
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {loadingStats ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                stats.activeServices
              )}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
              Servis Aktif
            </p>
          </div>
        </GlassCard>

        <GlassCard className="group hover:scale-[1.02] transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
              <DollarSign className="text-white" size={20} />
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
              <ArrowUpRight size={12} />
              +8%
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {loadingStats ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                `Rp ${stats.totalRevenue.toLocaleString("id-ID")}`
              )}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
              Pendapatan (30 Hari)
            </p>
          </div>
        </GlassCard>

        <GlassCard className="group hover:scale-[1.02] transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg">
              <Briefcase className="text-white" size={20} />
            </div>
            {stats.activeJobs > 0 && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                <CheckCircle2 size={12} />
                Active
              </div>
            )}
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
              {loadingStats ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                stats.activeJobs
              )}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
              Lowongan Aktif
            </p>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Reviews Pending
                </p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  {loadingStats ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    stats.pendingReviews
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push("/dashboard/admin/reviews")}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="View pending reviews"
            >
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Komentar Baru (24 Jam)
                </p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  {loadingStats ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    stats.newComments
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push("/dashboard/admin/comments")}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="View new comments"
            >
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/10">
                <Megaphone className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Pengumuman Aktif
                </p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  {loadingStats ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    stats.activeAnnouncements
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => router.push("/dashboard/admin/announcements")}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="View active announcements"
            >
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </GlassCard>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="text-[#00d4aa]" size={20} />
            Quick Actions
            {isSuperAdminUser && (
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                (Super Admin view)
              </span>
            )}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {visibleActions.length} actions available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.href}
                onClick={() => router.push(action.href)}
                className="group bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-left hover:shadow-lg hover:border-[#00d4aa]/50 dark:hover:border-[#00d4aa]/50 transition-all duration-300 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-xl bg-gradient-to-br ${action.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="text-white" size={20} />
                    </div>

                    <div className="flex items-center gap-2">
                      {action.requiresSuperAdmin && (
                        <span className="px-2 py-1 text-[10px] font-semibold rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 flex items-center gap-1">
                          <Crown className="w-2.5 h-2.5" />
                          SUPER
                        </span>
                      )}
                      {action.badge && (
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                          {action.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-[#00d4aa] dark:group-hover:text-[#00d4aa] transition-colors">
                    {action.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {action.description}
                  </p>

                  <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight
                      className="text-slate-400 group-hover:text-[#00d4aa]"
                      size={16}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div 
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg ring-2 ${
                isSuperAdminUser 
                  ? 'bg-gradient-to-br from-yellow-500 to-orange-600 ring-yellow-500/30'
                  : 'bg-gradient-to-br from-red-500 to-rose-600 ring-red-500/30'
              }`}
            >
              {profile?.full_name?.charAt(0)?.toUpperCase() ||
                user?.email?.charAt(0)?.toUpperCase() ||
                "A"}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                {profile?.full_name || user?.email?.split("@")[0] || "Admin"}
                {isSuperAdminUser && (
                  <Crown className="w-4 h-4 text-yellow-500" />
                )}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {user?.email}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span 
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                    isSuperAdminUser
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300'
                  }`}
                >
                  {isSuperAdminUser ? (
                    <>
                      <Crown className="w-2.5 h-2.5 mr-1" />
                      super_admin
                    </>
                  ) : (
                    <>
                      <Shield className="w-2.5 h-2.5 mr-1" />
                      {profile?.role || "admin"}
                    </>
                  )}
                </span>
                {profile?.two_factor_enabled && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
                    <ShieldCheck className="w-2.5 h-2.5 mr-1" />
                    2FA Enabled
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">Session ID</p>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-300 mt-1">
              {user?.id?.substring(0, 8)}...
            </p>
            {profile?.email_verified && (
              <p className="text-[10px] text-green-600 dark:text-green-400 mt-1 flex items-center justify-end gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Email verified
              </p>
            )}
          </div>
        </div>
      </GlassCard>

      <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-800">
        <p>
          Data auto-refresh setiap 30 detik • Tekan <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px]">Ctrl+R</kbd> untuk refresh manual
        </p>
      </div>
    </div>
  );
}