"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { GlassCard } from "../../_components/cards/GlassCard";
import {
  Activity,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  User,
  Calendar,
  Globe,
  Monitor,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Edit,
  Trash2,
  Plus,
  LogIn,
  LogOut,
  Shield,
  FileText,
  Star,
  MessageSquare,
  Wrench,
  Settings,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ============================================================
// TYPE DEFINITIONS
// ============================================================
interface ActivityLog {
  id: string;
  user_id: string | null;
  action: string;
  target_type: string | null;
  target_id: string | null;
  details: any;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
  profiles?: {
    name: string | null;
    email: string | null;
    avatar_url: string | null;
  } | null;
}

interface ActivityStats {
  total: number;
  today: number;
  thisWeek: number;
  critical: number;
}

type ActionType = "all" | "create" | "update" | "delete" | "login" | "logout" | "admin";
type TimeRange = "all" | "today" | "week" | "month";

const ADMIN_EMAILS = ["rizelwinhaner@gmail.com"];

// ============================================================
// HELPER FUNCTIONS
// ============================================================
function getActionIcon(action: string): LucideIcon {
  const actionLower = action.toLowerCase();
  if (actionLower.includes("login")) return LogIn;
  if (actionLower.includes("logout")) return LogOut;
  if (actionLower.includes("create")) return Plus;
  if (actionLower.includes("update") || actionLower.includes("edit")) return Edit;
  if (actionLower.includes("delete")) return Trash2;
  if (actionLower.includes("review")) return Star;
  if (actionLower.includes("comment")) return MessageSquare;
  if (actionLower.includes("service")) return Wrench;
  if (actionLower.includes("user")) return User;
  if (actionLower.includes("admin") || actionLower.includes("security")) return Shield;
  if (actionLower.includes("promo")) return Tag;
  if (actionLower.includes("settings")) return Settings;
  if (actionLower.includes("article") || actionLower.includes("post")) return FileText;
  return Activity;
}

function getActionColor(action: string): string {
  const actionLower = action.toLowerCase();
  if (actionLower.includes("create")) return "from-green-500 to-emerald-500";
  if (actionLower.includes("update") || actionLower.includes("edit")) return "from-blue-500 to-cyan-500";
  if (actionLower.includes("delete")) return "from-red-500 to-rose-500";
  if (actionLower.includes("login")) return "from-purple-500 to-pink-500";
  if (actionLower.includes("logout")) return "from-slate-500 to-gray-500";
  if (actionLower.includes("admin") || actionLower.includes("security")) return "from-amber-500 to-orange-500";
  return "from-indigo-500 to-blue-500";
}

function getActionBadgeColor(action: string): string {
  const actionLower = action.toLowerCase();
  if (actionLower.includes("create")) return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
  if (actionLower.includes("update") || actionLower.includes("edit")) return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
  if (actionLower.includes("delete")) return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
  if (actionLower.includes("login")) return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
  if (actionLower.includes("logout")) return "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20";
  if (actionLower.includes("admin") || actionLower.includes("security")) return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
  return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20";
}

function formatAction(action: string): string {
  return action
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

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
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function getDeviceType(userAgent: string | null): string {
  if (!userAgent) return "Unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("mobile")) return "Mobile";
  if (ua.includes("tablet") || ua.includes("ipad")) return "Tablet";
  return "Desktop";
}

function getBrowser(userAgent: string | null): string {
  if (!userAgent) return "Unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("chrome")) return "Chrome";
  if (ua.includes("firefox")) return "Firefox";
  if (ua.includes("safari") && !ua.includes("chrome")) return "Safari";
  if (ua.includes("edge")) return "Edge";
  return "Other";
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export function ActivityLogClient() {
  const supabase = useMemo(() => createClient(), []);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [stats, setStats] = useState<ActivityStats>({
    total: 0,
    today: 0,
    thisWeek: 0,
    critical: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState<ActionType>("all");
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedActivity, setSelectedActivity] = useState<ActivityLog | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [userLoaded, setUserLoaded] = useState(false);
  
  const itemsPerPage = 15;

  // ============================================================
  // ✅ FETCH CURRENT USER & ADMIN STATUS (DULU!)
  // ============================================================
  useEffect(() => {
    let mounted = true;

    const fetchCurrentUser = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();

        if (!mounted) return;

        if (error || !user) {
          setCurrentUser(null);
          setIsAdmin(false);
          setUserLoaded(true);
          return;
        }

        setCurrentUser(user);

        const emailMatch = user.email && ADMIN_EMAILS.includes(user.email.toLowerCase());
        
        if (emailMatch) {
          setIsAdmin(true);
          setUserLoaded(true);
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        if (!mounted) return;

        const isUserAdmin = 
          profile?.role === "admin" || 
          profile?.role === "super_admin" ||
          profile?.role === "superadmin";

        setIsAdmin(isUserAdmin);
        setUserLoaded(true);
      } catch (error) {
        console.error("[ActivityLog] Error fetching current user:", error);
        if (mounted) {
          setIsAdmin(false);
          setUserLoaded(true);
        }
      }
    };

    fetchCurrentUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT") {
        setCurrentUser(null);
        setIsAdmin(false);
        setUserLoaded(true);
      } else if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        fetchCurrentUser();
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  // ============================================================
  // FETCH ACTIVITIES
  // ============================================================
    const fetchActivities = useCallback(async () => {
    if (!userLoaded) {
      setLoading(true);
      return;
    }

    try {
      setLoading(true);

      const now = new Date();
      let dateFilter: Date | null = null;

      if (timeRange === "today") {
        dateFilter = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      } else if (timeRange === "week") {
        dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      } else if (timeRange === "month") {
        dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      }

      let query = supabase
        .from("audit_logs")
        .select(
          `
          *,
          profiles:user_id (name, email, avatar_url)
        `,
          { count: "exact" }
        )
        .order("created_at", { ascending: false });

      if (!isAdmin) {
        if (!currentUser?.id) {
          setActivities([]);
          setTotalPages(0);
          setStats({ total: 0, today: 0, thisWeek: 0, critical: 0 });
          setLoading(false);
          return;
        }
        query = query.eq("user_id", currentUser.id);
      }

      if (dateFilter) {
        query = query.gte("created_at", dateFilter.toISOString());
      }

      if (actionFilter !== "all") {
        query = query.ilike("action", `%${actionFilter}%`);
      }

      const from = (currentPage - 1) * itemsPerPage;
      const to = from + itemsPerPage - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) {
        console.error("Error fetching activities:", error);
        throw error;
      }

      setActivities(data || []);
      setTotalPages(Math.ceil((count || 0) / itemsPerPage));

      const getStatsCount = async (filterDate?: Date) => {
        let q = supabase.from("audit_logs").select("*", { count: "exact", head: true });
        if (!isAdmin && currentUser?.id) {
          q = q.eq("user_id", currentUser.id);
        }
        if (filterDate) {
          q = q.gte("created_at", filterDate.toISOString());
        }
        const { count, error } = await q;
        if (error) {
          console.error("[Stats] Error:", error);
          return 0;
        }
        return count || 0;
      };

      const [todayCount, weekCount, totalCount] = await Promise.all([
        getStatsCount(new Date(now.getFullYear(), now.getMonth(), now.getDate())),
        getStatsCount(new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)),
        getStatsCount(),
      ]);

      setStats({
        total: totalCount,
        today: todayCount,
        thisWeek: weekCount,
        critical: 0,
      });

      setLastUpdated(new Date());
    } catch (error) {
      console.error("Error in fetchActivities:", error);
    } finally {
      setLoading(false);
    }
  }, [
    supabase,
    currentPage,
    actionFilter,
    timeRange,
    userLoaded,
    isAdmin,
    currentUser,
  ]);

  // ============================================================
  // EFFECT: Fetch data + Realtime
  // ============================================================
  useEffect(() => {
    if (!userLoaded) return;

    fetchActivities();

    // Real-time subscription
    const channelName = isAdmin 
      ? "activity-logs-admin" 
      : `activity-logs-${currentUser?.id || "guest"}`;

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { 
          event: "INSERT", 
          schema: "public", 
          table: "audit_logs",
          ...(!isAdmin && currentUser?.id ? { filter: `user_id=eq.${currentUser.id}` } : {})
        },
        (payload) => {
          console.log("[Realtime] New activity:", payload);
          fetchActivities();
        }
      )
      .subscribe();

    const interval = setInterval(fetchActivities, 30000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(interval);
    };
  }, [fetchActivities, supabase, userLoaded, isAdmin, currentUser]);

  useEffect(() => {
    setCurrentPage(1);
  }, [actionFilter, timeRange, searchQuery]);

  // ============================================================
  // CLIENT-SIDE SEARCH FILTER
  // ============================================================
  const filteredActivities = useMemo(() => {
    if (!searchQuery) return activities;
    const query = searchQuery.toLowerCase();
    return activities.filter(
      (activity) =>
        activity.action.toLowerCase().includes(query) ||
        activity.profiles?.name?.toLowerCase().includes(query) ||
        activity.profiles?.email?.toLowerCase().includes(query) ||
        activity.target_type?.toLowerCase().includes(query) ||
        activity.ip_address?.toLowerCase().includes(query)
    );
  }, [activities, searchQuery]);

  // ============================================================
  // EXPORT FUNCTION
  // ============================================================
  const handleExport = () => {
    const csvContent = [
      ["Date", "User", "Action", "Target Type", "IP Address", "Details"],
      ...filteredActivities.map((activity) => [
        formatDateTime(activity.created_at),
        activity.profiles?.name || activity.profiles?.email || "System",
        formatAction(activity.action),
        activity.target_type || "-",
        activity.ip_address || "-",
        JSON.stringify(activity.details || {}),
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `activity-log-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 flex-wrap">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50" />
              <Activity className="relative text-blue-500" size={32} />
            </div>
            Activity Log
            {!userLoaded ? (
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-slate-500/10 text-slate-500 border border-slate-500/20">
                Loading...
              </span>
            ) : isAdmin ? (
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center gap-1">
                <Shield size={12} />
                Admin View — All Activities
              </span>
            ) : (
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center gap-1">
                <User size={12} />
                My Activity Only
              </span>
            )}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {isAdmin
              ? "Track all system and user activities in real-time"
              : "Track your personal activity history"}
          </p>
        </div>
        {lastUpdated && (
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>Live • {lastUpdated.toLocaleTimeString()}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Activity} label="Total Activities" value={stats.total} color="from-blue-500 to-cyan-500" />
        <StatCard icon={Calendar} label="Today" value={stats.today} color="from-green-500 to-emerald-500" />
        <StatCard icon={Calendar} label="This Week" value={stats.thisWeek} color="from-purple-500 to-pink-500" />
        <StatCard icon={Shield} label="Critical Events" value={stats.critical} color="from-amber-500 to-orange-500" />
      </div>

      <GlassCard>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search activities, users, actions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>

          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value as ActionType)}
            className="px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
          >
            <option value="all">All Actions</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={timeRange}
            onChange={(e) => {
              setTimeRange(e.target.value as TimeRange);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={fetchActivities}
              disabled={loading || !userLoaded}
              className="p-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 hover:border-blue-400/50 transition-all disabled:opacity-50"
              title="Refresh"
            >
              <RefreshCw size={18} className={cn("text-slate-600 dark:text-slate-300", loading && "animate-spin")} />
            </button>
            <button
              onClick={handleExport}
              disabled={filteredActivities.length === 0}
              className="p-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 hover:border-blue-400/50 transition-all disabled:opacity-50"
              title="Export CSV"
            >
              <Download size={18} className="text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </div>
      </GlassCard>

      <GlassCard padding="none">
        {loading && activities.length === 0 ? (
          <div className="p-12 text-center">
            <RefreshCw size={48} className="mx-auto text-blue-500 mb-4 animate-spin" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading activities...</p>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="p-12 text-center">
            <Activity size={48} className="mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No Activities Found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {searchQuery ? "Try adjusting your search or filters" : "Activities will appear here as they occur"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200/50 dark:border-white/10 bg-slate-50/50 dark:bg-white/5">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Action</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Target</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">IP Address</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/50 dark:divide-white/10">
                {filteredActivities.map((activity) => {
                  const Icon = getActionIcon(activity.action);
                  const colorClass = getActionColor(activity.action);
                  const badgeClass = getActionBadgeColor(activity.action);
                  const userName = activity.profiles?.name || activity.profiles?.email || "System";
                  const userInitial = userName.charAt(0).toUpperCase();

                  return (
                    <tr key={activity.id} className="hover:bg-white/50 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            {activity.profiles?.avatar_url ? (
                              <img src={activity.profiles.avatar_url} alt={userName} className="w-9 h-9 rounded-full object-cover ring-2 ring-white/20" />
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm ring-2 ring-white/20">
                                {userInitial}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">{userName}</p>
                            {activity.profiles?.email && (
                              <p className="text-xs text-slate-500 dark:text-slate-400">{activity.profiles.email}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={cn("p-1.5 rounded-lg bg-gradient-to-br", colorClass)}>
                            <Icon className="text-white" size={14} />
                          </div>
                          <span className={cn("px-2 py-1 text-xs font-semibold rounded-full border", badgeClass)}>
                            {formatAction(activity.action)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {activity.target_type ? (
                          <div>
                            <p className="text-sm text-slate-900 dark:text-white capitalize">{activity.target_type}</p>
                            {activity.target_id && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{activity.target_id.substring(0, 8)}...</p>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {activity.ip_address ? (
                          <div className="flex items-center gap-2">
                            <Globe size={14} className="text-slate-400" />
                            <span className="text-sm text-slate-900 dark:text-white font-mono">{activity.ip_address}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-slate-900 dark:text-white">{formatTimeAgo(activity.created_at)}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{formatDateTime(activity.created_at)}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedActivity(activity)}
                          className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} className="text-slate-600 dark:text-slate-300" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200/50 dark:border-white/10">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Page {currentPage} of {totalPages} • {filteredActivities.length} activities
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-sm font-medium transition-all",
                      currentPage === pageNum
                        ? "bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg"
                        : "text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/10"
                    )}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} className="text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      {selectedActivity && (
        <ActivityDetailModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
      )}
    </div>
  );
}

// ============================================================
// STAT CARD COMPONENT
// ============================================================
interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
}

function StatCard({ icon: Icon, label, value, color }: StatCardProps) {
  return (
    <div className="dash-stat-card group">
      <div className="flex items-center justify-between mb-3">
        <div className={cn("p-2.5 rounded-xl bg-gradient-to-br shadow-lg", color)}>
          <Icon className="text-white" size={20} aria-hidden="true" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono">{value.toLocaleString()}</p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

// ============================================================
// DETAIL MODAL
// ============================================================
interface ActivityDetailModalProps {
  activity: ActivityLog;
  onClose: () => void;
}

function ActivityDetailModal({ activity, onClose }: ActivityDetailModalProps) {
  const Icon = getActionIcon(activity.action);
  const colorClass = getActionColor(activity.action);
  const userName = activity.profiles?.name || activity.profiles?.email || "System";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl rounded-2xl border border-slate-200/50 dark:border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-xl bg-gradient-to-br", colorClass)}>
              <Icon className="text-white" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Activity Details</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{formatDateTime(activity.created_at)}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 transition-colors">
            <X size={20} className="text-slate-600 dark:text-slate-300" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
            {activity.profiles?.avatar_url ? (
              <img src={activity.profiles.avatar_url} alt={userName} className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg ring-2 ring-white/20">
                {userInitial}
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{userName}</p>
              {activity.profiles?.email && <p className="text-xs text-slate-500 dark:text-slate-400">{activity.profiles.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem icon={Activity} label="Action" value={formatAction(activity.action)} />
            <DetailItem icon={FileText} label="Target Type" value={activity.target_type || "-"} />
            <DetailItem icon={Globe} label="IP Address" value={activity.ip_address || "-"} />
            <DetailItem icon={Monitor} label="Device" value={getDeviceType(activity.user_agent)} />
            <DetailItem icon={Monitor} label="Browser" value={getBrowser(activity.user_agent)} />
            <DetailItem icon={Calendar} label="Timestamp" value={formatDateTime(activity.created_at)} />
          </div>

          {activity.target_id && (
            <div className="p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Target ID</p>
              <p className="text-sm text-slate-900 dark:text-white font-mono break-all">{activity.target_id}</p>
            </div>
          )}

          {activity.details && Object.keys(activity.details).length > 0 && (
            <div className="p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Details</p>
              <pre className="text-xs text-slate-900 dark:text-white font-mono overflow-x-auto">
                {JSON.stringify(activity.details, null, 2)}
              </pre>
            </div>
          )}

          {activity.user_agent && (
            <div className="p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">User Agent</p>
              <p className="text-xs text-slate-900 dark:text-white font-mono break-all">{activity.user_agent}</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-200/50 dark:border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface DetailItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

function DetailItem({ icon: Icon, label, value }: DetailItemProps) {
  return (
    <div className="p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className="text-slate-400" aria-hidden="true" />
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</p>
      </div>
      <p className="text-sm text-slate-900 dark:text-white font-medium capitalize">{value}</p>
    </div>
  );
}