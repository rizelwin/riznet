"use client";

import {
  Bell,
  Search,
  Moon,
  Sun,
  Command,
  Sparkles,
  User,
  LogOut,
  Settings,
  HelpCircle,
  X,
  ChevronDown,
  Menu,
  LayoutDashboard,
  Users,
  Star,
  MessageSquare,
  Wrench,
  BarChart3,
  Activity,
  Bell as BellIcon,
  Megaphone,
  MessageCircle,
  Database,
  Tag,
  Shield,
  Crown,
  ShieldCheck,
  Package,
  ShoppingCart,
  CreditCard,
  DollarSign,
  FileText,
  Receipt,
  Check,
  CheckCheck,
  Clock,
  AlertCircle,
  Info,
  AlertTriangle,
  Loader2,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { getUserDisplayName } from '@/types/profile';

import { useAuth } from "@/hooks/useAuth";
import {
  isAdmin as checkIsAdmin,
  isSuperAdmin as checkIsSuperAdmin,
} from "@/lib/permissions";
import type { RealtimeSubscribeStatus } from "@/types";

interface DashboardNavbarProps {
  onMenuClick?: () => void;
}

interface SearchResult {
  label: string;
  href: string;
  icon: any;
  category: string;
  keywords?: string[];
  requiresAdmin?: boolean;
  requiresSuperAdmin?: boolean;
  description?: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  link?: string;
  is_read: boolean;
  created_at: string;
}

type NotificationFilter = "all" | "unread" | "info" | "success" | "warning" | "error";

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Baru saja";
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getNotificationIcon(type: string) {
  switch (type) {
    case "success":
      return <Check className="w-4 h-4 text-green-500" />;
    case "warning":
      return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
    case "error":
      return <AlertCircle className="w-4 h-4 text-red-500" />;
    default:
      return <Info className="w-4 h-4 text-blue-500" />;
  }
}

export function DashboardNavbar({ onMenuClick }: DashboardNavbarProps) {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);

  const { user, profile, signOut, isAdmin, isSuperAdmin } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [selectedResultIndex, setSelectedResultIndex] = useState(0);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState<NotificationFilter>("all");
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);

  const userRole = isSuperAdminUser
    ? "super_admin"
    : isAdminUser
    ? "admin"
    : "user";
  const userName = getUserDisplayName(user, profile as any);
  const userAvatar = profile?.avatar_url || null;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "U";

  const dashboardSearchIndex: SearchResult[] = useMemo(
    () => [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        category: "Overview",
        keywords: ["home", "main", "overview"],
        description: "Halaman utama dashboard",
      },
      {
        label: "Settings",
        href: "account",
        icon: Settings,
        category: "Account",
        keywords: ["preferences", "config", "profile", "pengaturan"],
        description: "Pengaturan akun",
      },
      {
        label: "Admin Panel",
        href: "/dashboard/admin",
        icon: Shield,
        category: "Admin",
        keywords: ["admin", "control", "panel"],
        requiresAdmin: true,
        description: "Panel administrasi",
      },
    ],
    []
  );

  const filteredSearchIndex = useMemo(() => {
    return dashboardSearchIndex.filter((item) => {
      if (item.requiresSuperAdmin && !isSuperAdminUser) return false;
      if (item.requiresAdmin && !isAdminUser) return false;
      return true;
    });
  }, [dashboardSearchIndex, isAdminUser, isSuperAdminUser]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return filteredSearchIndex.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.keywords?.some((kw) => kw.toLowerCase().includes(query))
    );
  }, [searchQuery, filteredSearchIndex]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notif) => {
      if (notificationFilter === "all") return true;
      if (notificationFilter === "unread") return !notif.is_read;
      return notif.type === notificationFilter;
    });
  }, [notifications, notificationFilter]);

  useEffect(() => {
    setMounted(true);
    
    try {
      const saved = localStorage.getItem("recentSearches");
      if (saved) {
        setRecentSearches(JSON.parse(saved));
      }
    } catch (error) {
      console.warn("[Navbar] Failed to load recent searches:", error);
    }
  }, []);


  const fetchNotifications = useCallback(async () => {
    if (!user?.id) {
      console.log('[Navbar] No user ID, skipping notifications fetch');
      return;
    }

    try {
      setNotificationsLoading(true);
      
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) {
        if (error.code !== '42P01') {
          console.error("[Navbar] Fetch notifications error:", error);
          toast.error("Failed to load notifications", {
            description: error.message,
            duration: 3000,
          });
        } else {
          console.warn("[Navbar] Notifications table not found. Please run migration SQL.");
        }
        return;
      }

      setNotifications(data || []);
      setUnreadCount(data?.filter((n: Notification) => !n.is_read).length || 0);
    } catch (error: any) {
      if (error.message?.includes('relation "public.notifications" does not exist')) {
        console.warn("[Navbar] Notifications table not found. Please run migration SQL.");
      } else {
        console.error("[Navbar] Unexpected error fetching notifications:", error);
        toast.error("Failed to load notifications", {
          description: error.message || "An unexpected error occurred",
          duration: 3000,
        });
      }
    } finally {
      setNotificationsLoading(false);
    }
  }, [user?.id, supabase]);


  useEffect(() => {
    if (mounted && user) {
      fetchNotifications();
    }
  }, [mounted, user, fetchNotifications]);

  useEffect(() => {
    if (!user || !mounted) return;

    const channel = supabase
      .channel("navbar-notifications")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        (payload: any) => {
          const newNotif = payload.new as Notification;
          setNotifications((prev) => [newNotif, ...prev]);
          setUnreadCount((prev) => prev + 1);

          toast.info(newNotif.title, {
            description: newNotif.message,
            duration: 5000,
            action: newNotif.link
              ? {
                  label: "Lihat",
                  onClick: () => router.push(newNotif.link!),
                }
              : undefined,
          });
        }
      )
      .subscribe((status: RealtimeSubscribeStatus) => {
        if (status === "SUBSCRIBED") {
          setRealtimeConnected(true);
        } else if (status === "CHANNEL_ERROR") {
          setRealtimeConnected(false);
          console.error("[Navbar] Realtime channel error");
        }
      });

    return () => {
      supabase.removeChannel(channel);
      setRealtimeConnected(false);
    };
  }, [user, mounted, supabase, router]);

  useEffect(() => {
    setSelectedResultIndex(0);
  }, [searchResults]);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [showSearch]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setShowSearch(true);
      }
      if (e.key === "Escape") {
        setShowSearch(false);
        setShowUserMenu(false);
        setShowNotifications(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearchKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedResultIndex((prev) =>
          Math.min(prev + 1, searchResults.length - 1)
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedResultIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && searchResults[selectedResultIndex]) {
        e.preventDefault();
        
        const query = searchQuery.trim();
        if (query) {
          const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5);
          setRecentSearches(updated);
          try {
            localStorage.setItem("recentSearches", JSON.stringify(updated));
          } catch (error) {
            console.warn("[Navbar] Failed to save recent searches:", error);
          }
        }

        router.push(searchResults[selectedResultIndex].href);
        setShowSearch(false);
        setSearchQuery("");
      }
    },
    [searchResults, selectedResultIndex, router, searchQuery, recentSearches]
  );

  useEffect(() => {
    if (searchResultsRef.current) {
      const selectedElement = searchResultsRef.current.children[
        selectedResultIndex
      ] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }, [selectedResultIndex]);

  const handleMarkAsRead = useCallback(async (notificationId: string) => {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId);

      if (error) throw error;

      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error("[Navbar] Mark as read error:", error);
      toast.error("Gagal menandai sebagai dibaca");
    }
  }, [supabase]);

  const handleMarkAllAsRead = useCallback(async () => {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", user?.id)
        .eq("is_read", false);

      if (error) throw error;

      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
      toast.success("Semua notifikasi ditandai sebagai dibaca");
    } catch (error) {
      console.error("[Navbar] Mark all as read error:", error);
      toast.error("Gagal menandai semua sebagai dibaca");
    }
  }, [supabase, user?.id]);

  const handleNotificationClick = useCallback(async (notification: Notification) => {
    if (!notification.is_read) {
      await handleMarkAsRead(notification.id);
    }

    if (notification.link) {
      router.push(notification.link);
    }

    setShowNotifications(false);
  }, [handleMarkAsRead, router]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut();
      router.replace("/login");
    } catch (error) {
      console.error("[Navbar] Logout error:", error);
      toast.error("Logout gagal", {
        description: "Silakan coba lagi",
      });
    }
  }, [signOut, router]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    try {
      localStorage.removeItem("recentSearches");
    } catch (error) {
      console.warn("[Navbar] Failed to clear recent searches:", error);
    }
  }, []);

  if (!mounted) return null;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 dark:border-slate-800/60 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-slate-950/60">
        <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu size={20} className="text-slate-600 dark:text-slate-300" />
          </button>

          <div className="hidden lg:block w-64 flex-shrink-0" />

          <div className="flex-1 max-w-xl">
            <button
              onClick={() => setShowSearch(true)}
              className="w-full flex items-center gap-3 bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              aria-label="Search dashboard"
            >
              <Search size={16} className="text-slate-400 group-hover:text-slate-500" />
              <span className="flex-1 text-left">Search dashboard...</span>
              <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-1.5 font-mono text-[10px] font-medium text-slate-500">
                <Command size={10} />
                K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => router.push("/help")}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-[#00d4aa] to-[#00b894] text-white text-sm font-medium hover:from-[#00b894] hover:to-[#009e7e] transition-all shadow-sm hover:shadow-md"
            >
              <Sparkles size={16} />
              <span>AI Help</span>
            </button>

            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
              >
                <Bell size={20} className="text-slate-600 dark:text-slate-300" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full ring-2 ring-white dark:ring-slate-950 animate-pulse">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
                {realtimeConnected && (
                  <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-green-500" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        Notifications
                        {realtimeConnected && (
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        )}
                      </h3>
                      {unreadCount > 0 && (
                        <button
                          onClick={handleMarkAllAsRead}
                          className="text-xs text-[#00d4aa] hover:text-[#00b894] font-medium flex items-center gap-1"
                        >
                          <CheckCheck size={12} />
                          Mark all read
                        </button>
                      )}
                    </div>
                    
                    <div className="flex gap-1 flex-wrap">
                      {(["all", "unread", "info", "success", "warning", "error"] as NotificationFilter[]).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setNotificationFilter(filter)}
                          className={cn(
                            "px-2 py-1 text-[10px] font-medium rounded-full transition-colors capitalize",
                            notificationFilter === filter
                              ? "bg-[#00d4aa]/10 text-[#00d4aa]"
                              : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                          )}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="max-h-96 overflow-y-auto">
                    {notificationsLoading ? (
                      <div className="p-8 text-center">
                        <Loader2 className="w-6 h-6 animate-spin text-[#00d4aa] mx-auto mb-2" />
                        <p className="text-sm text-slate-500">Loading notifications...</p>
                      </div>
                    ) : filteredNotifications.length === 0 ? (
                      <div className="p-8 text-center">
                        <Bell size={32} className="mx-auto mb-3 opacity-20" />
                        <p className="text-sm text-slate-500">
                          {notificationFilter === "all"
                            ? "No notifications yet"
                            : `No ${notificationFilter} notifications`}
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredNotifications.map((notification) => (
                          <button
                            key={notification.id}
                            onClick={() => handleNotificationClick(notification)}
                            className={cn(
                              "w-full p-4 text-left hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors",
                              !notification.is_read && "bg-blue-50/50 dark:bg-blue-950/20"
                            )}
                          >
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {getNotificationIcon(notification.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                  <p className={cn(
                                    "text-sm font-medium truncate",
                                    !notification.is_read
                                      ? "text-slate-900 dark:text-white"
                                      : "text-slate-600 dark:text-slate-400"
                                  )}>
                                    {notification.title}
                                  </p>
                                  {!notification.is_read && (
                                    <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-1">
                                  {notification.message}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                  <Clock size={10} />
                                  <span>{formatTimeAgo(notification.created_at)}</span>
                                  {notification.link && (
                                    <ExternalLink size={10} className="ml-auto" />
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <Link
                      href="/dashboard/admin/notifications"
                      className="text-xs text-[#00d4aa] hover:text-[#00b894] font-medium flex items-center justify-center gap-1"
                      onClick={() => setShowNotifications(false)}
                    >
                      View all notifications
                      <ExternalLink size={10} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={20} className="text-slate-300" />
              ) : (
                <Moon size={20} className="text-slate-600" />
              )}
            </button>

            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 p-1.5 pr-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                aria-label="User menu"
                aria-expanded={showUserMenu}
              >
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt={userName}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                  />
                ) : (
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm ring-2 ${
                      isSuperAdminUser
                        ? "bg-gradient-to-br from-yellow-500 to-orange-600 ring-yellow-500/30"
                        : isAdminUser
                        ? "bg-gradient-to-br from-red-500 to-rose-600 ring-red-500/30"
                        : "bg-gradient-to-br from-[#00d4aa] to-[#00b894] ring-[#00d4aa]/30"
                    }`}
                  >
                    {userInitial}
                  </div>
                )}
                <ChevronDown
                  size={16}
                  className={cn(
                    "text-slate-500 transition-transform",
                    showUserMenu && "rotate-180"
                  )}
                />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                      {userName}
                      {isSuperAdminUser && (
                        <Crown className="w-3.5 h-3.5 text-yellow-500" />
                      )}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {user?.email}
                    </p>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      {isSuperAdminUser ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-yellow-500 to-orange-600 text-white shadow-sm">
                          <Crown size={10} />
                          Super Admin
                        </span>
                      ) : isAdminUser ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-sm">
                          <Shield size={10} />
                          Administrator
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#00d4aa]/10 text-[#00b894] dark:bg-[#00d4aa]/20 dark:text-[#00d4aa] capitalize">
                          {userRole}
                        </span>
                      )}
                      {profile?.two_factor_enabled && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300">
                          <ShieldCheck size={10} />
                          2FA
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/account");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <User size={16} className="text-slate-500" />
                      Profile
                    </button>

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/account/settings");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Settings size={16} className="text-slate-500" />
                      Settings
                    </button>

                    {isAdminUser && (
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          router.push("/dashboard/admin");
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Shield
                          size={16}
                          className={isSuperAdminUser ? "text-yellow-500" : "text-red-500"}
                        />
                        {isSuperAdminUser ? "Super Admin Panel" : "Admin Panel"}
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/help");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <HelpCircle size={16} className="text-slate-500" />
                      Help
                    </button>
                  </div>

                  <div className="p-2 border-t border-slate-200 dark:border-slate-800">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors text-left text-sm text-red-600 dark:text-red-400"
                    >
                      <LogOut size={16} />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showSearch && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4 animate-in fade-in duration-200"
          onClick={() => setShowSearch(false)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <Search size={20} className="text-slate-400" />
              <input
                ref={searchInputRef}
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search pages, settings, and more..."
                className="flex-1 bg-transparent outline-none text-base text-slate-900 dark:text-white placeholder:text-slate-400"
                aria-label="Search"
              />
              <button
                type="button"
                onClick={() => setShowSearch(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close search"
              >
                <X size={16} className="text-slate-400" />
              </button>
            </div>

            <div ref={searchResultsRef} className="max-h-[60vh] overflow-y-auto">
              {searchQuery.trim() === "" ? (
                <div className="p-6">
                  {recentSearches.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                          Recent Searches
                        </p>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((search, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSearchQuery(search)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                          >
                            <Clock size={14} className="text-slate-400" />
                            <span>{search}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">
                      Quick Links
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {filteredSearchIndex.slice(0, 8).map((result) => {
                        const Icon = result.icon;
                        return (
                          <Link
                            key={result.href}
                            href={result.href}
                            onClick={() => setShowSearch(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-sm"
                          >
                            <Icon size={14} className="text-slate-400" />
                            <span className="text-slate-700 dark:text-slate-300 truncate">
                              {result.label}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-8 text-center">
                  <Search size={40} className="mx-auto mb-3 opacity-20" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    No results found for &quot;{searchQuery}&quot;
                  </p>
                  <p className="text-xs text-slate-500">
                    Try different keywords or check spelling
                  </p>
                </div>
              ) : (
                <div className="p-2">
                  <p className="px-3 py-2 text-xs text-slate-500">
                    {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} found
                  </p>
                  {searchResults.map((result, index) => {
                    const Icon = result.icon;
                    const isSelected = index === selectedResultIndex;
                    return (
                      <Link
                        key={result.href}
                        href={result.href}
                        onClick={() => {
                          setShowSearch(false);
                          setSearchQuery("");
                        }}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group",
                          isSelected
                            ? "bg-[#00d4aa]/10 dark:bg-[#00d4aa]/10"
                            : "hover:bg-slate-100 dark:hover:bg-slate-900"
                        )}
                      >
                        <div
                          className={cn(
                            "p-2 rounded-lg transition-colors",
                            isSelected
                              ? "bg-[#00d4aa]/20 dark:bg-[#00d4aa]/20"
                              : "bg-slate-100 dark:bg-slate-800 group-hover:bg-[#00d4aa]/20 dark:group-hover:bg-[#00d4aa]/20"
                          )}
                        >
                          <Icon
                            className={cn(
                              "transition-colors",
                              isSelected
                                ? "text-[#00d4aa] dark:text-[#00d4aa]"
                                : "text-slate-600 dark:text-slate-400 group-hover:text-[#00d4aa] dark:group-hover:text-[#00d4aa]"
                            )}
                            size={16}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={cn(
                              "text-sm font-medium truncate",
                              isSelected
                                ? "text-[#00b894] dark:text-[#00d4aa]"
                                : "text-slate-900 dark:text-white"
                            )}
                          >
                            {result.label}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {result.category}
                            </p>
                            {result.description && (
                              <>
                                <span className="text-slate-300 dark:text-slate-600">•</span>
                                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                                  {result.description}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                        {isSelected && (
                          <kbd className="text-[10px] text-slate-400">↵</kbd>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                    ↵
                  </kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                    esc
                  </kbd>
                  Close
                </span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Command size={10} />
                <span>K to search</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}