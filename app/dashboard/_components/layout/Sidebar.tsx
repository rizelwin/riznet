"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Star,
  MessageSquare,
  Wrench,
  BarChart3,
  Settings,
  Activity,
  Bell,
  Database,
  Tag,
  Megaphone,
  MessageCircle,
  Shield,
  Crown,
  ShieldCheck,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Home,
  HelpCircle,
  Package,
  ShoppingCart,
  CreditCard,
  DollarSign,
  FileText,
  Briefcase,
  Receipt,
  RefreshCw,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { getUserDisplayName } from '@/types/profile';
import { useAuth } from "@/hooks/useAuth";
import type { RealtimeSubscribeStatus } from "@/types";

interface CountsState {
  users: number;
  reviews: number;
  comments: number;
  services: number;
  notifications: number;
  subscriptions: number;
  orders: number;
  cart: number;
  adminSubscriptions: number;
  adminOrders: number;
  careers: number;
}

interface MenuItem {
  icon: LucideIcon;
  label: string;
  href: string;
  countKey?: keyof CountsState;
  requiresAdmin?: boolean;
  requiresSuperAdmin?: boolean;
  isNew?: boolean;
  badge?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const menuSections: MenuSection[] = [
  {
    title: "Overview",
    items: [
      { icon: Home, label: "Homepage", href: "/" },
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: BarChart3, label: "Analytics", href: "/dashboard/admin/analytics", requiresAdmin: true },
      { icon: Activity, label: "Activity Log", href: "/dashboard/admin/activity", requiresAdmin: true },
    ],
  },
  {
    title: "My Account",
    items: [
      { icon: Package, label: "My Subscriptions", href: "/dashboard/subscriptions", countKey: "subscriptions", isNew: true },
      { icon: ShoppingCart, label: "My Orders", href: "/dashboard/orders", countKey: "orders", isNew: true },
      { icon: CreditCard, label: "Billing", href: "/dashboard/billing", isNew: true },
      { icon: ShoppingCart, label: "Shopping Cart", href: "/cart", countKey: "cart", isNew: true },
      { icon: Wrench, label: "My Services", href: "/dashboard/tracking" },
    ],
  },
  {
    title: "Admin",
    items: [
      { icon: Shield, label: "Admin Panel", href: "/dashboard/admin", requiresAdmin: true },
    ],
  },
  {
    title: "Management",
    items: [
      { icon: Users, label: "Users", href: "/dashboard/admin/users", requiresAdmin: true, countKey: "users" },
      { icon: Star, label: "Reviews", href: "/dashboard/admin/reviews", requiresAdmin: true, countKey: "reviews" },
      { icon: MessageSquare, label: "Comments", href: "/dashboard/admin/comments", requiresAdmin: true, countKey: "comments" },
      { icon: Wrench, label: "Services", href: "/dashboard/admin/services", requiresAdmin: true, countKey: "services" },
    ],
  },
  {
    title: "Commerce",
    items: [
      { icon: Package, label: "Subscriptions", href: "/dashboard/admin/subscriptions", requiresAdmin: true, countKey: "adminSubscriptions", isNew: true },
      { icon: ShoppingCart, label: "Orders", href: "/dashboard/admin/orders", requiresAdmin: true, countKey: "adminOrders", isNew: true },
      { icon: Briefcase, label: "Job & Careers", href: "/dashboard/admin/careers", requiresAdmin: true, countKey: "careers", isNew: true },
    ],
  },
  {
    title: "Communication",
    items: [
      { icon: Bell, label: "Notifications", href: "/dashboard/admin/notifications", requiresAdmin: true, countKey: "notifications" },
      { icon: Megaphone, label: "Announcements", href: "/dashboard/admin/announcements", requiresAdmin: true },
      { icon: MessageCircle, label: "Feedback", href: "/dashboard/admin/feedback", requiresAdmin: true },
    ],
  },
  {
    title: "System",
    items: [
      { icon: Database, label: "Database", href: "/dashboard/admin/database", requiresAdmin: true },
      { icon: Tag, label: "Promos", href: "/dashboard/admin/promos", requiresAdmin: true },
      { icon: Shield, label: "Maintenance", href: "/dashboard/admin/maintenance", requiresAdmin: true },
      { icon: Settings, label: "Admin Settings", href: "/dashboard/admin/settings" },
      { icon: Settings, label: "My Settings", href: "/account", requiresAdmin: true },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & FAQ", href: "/help" },
    ],
  },
];

function isMenuItemActive(pathname: string | null, itemHref: string): boolean {
  if (!pathname) return false;
  if (pathname === itemHref) return true;
  if (itemHref === "/" && pathname === "/") return true;
  if (pathname.startsWith(itemHref + "/")) return true;
  return false;
}

function formatCount(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const { user, profile, signOut, isAdmin, isSuperAdmin } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [counts, setCounts] = useState<CountsState>({
    users: 0, reviews: 0, comments: 0, services: 0, notifications: 0,
    subscriptions: 0, orders: 0, cart: 0, adminSubscriptions: 0, adminOrders: 0, careers: 0,
  });
  const [countsLoading, setCountsLoading] = useState(false);
  const [realtimeConnected, setRealtimeConnected] = useState(false);
  const [mounted, setMounted] = useState(false);
  const mountedRef = useRef(true);

  const userName = getUserDisplayName(user, profile as any);
  const userRole = isSuperAdminUser ? "super_admin" : isAdminUser ? "admin" : "user";
  const userAvatar = profile?.avatar_url || null;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "U";

  const filteredMenuSections = useMemo(() => {
    return menuSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          if (item.requiresSuperAdmin && !isSuperAdminUser) return false;
          if (item.requiresAdmin && !isAdminUser) return false;
          return true;
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [isAdminUser, isSuperAdminUser]);

  const fetchCounts = useCallback(async () => {
    if (!user?.id || !mountedRef.current) return;
    try {
      setCountsLoading(true);
      const [
        usersResult, reviewsResult, commentsResult, servicesResult, notificationsResult,
        subscriptionsResult, ordersResult, cartResult, adminSubscriptionsResult, adminOrdersResult, careersResult,
      ] = await Promise.allSettled([
        isAdminUser ? supabase.from("profiles").select("*", { count: "exact", head: true }) : Promise.resolve({ count: 0, error: null }),
        supabase.from("reviews").select("*", { count: "exact", head: true }),
        supabase.from("article_comments").select("*", { count: "exact", head: true }),
        isAdminUser
          ? supabase.from("services").select("*", { count: "exact", head: true }).in("status", ["pending", "in-progress"])
          : supabase.from("services").select("*", { count: "exact", head: true }).or(`customer_id.eq.${user.id},user_id.eq.${user.id}`).in("status", ["pending", "in-progress"]),
        isAdminUser
          ? supabase.from("notifications").select("*", { count: "exact", head: true }).eq("is_read", false)
          : supabase.from("notifications").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("is_read", false),
        supabase.from("user_subscriptions").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("status", "active"),
        supabase.from("orders").select("*", { count: "exact", head: true }).eq("user_id", user.id).in("status", ["pending", "processing"]),
        supabase.from("cart_items").select("*", { count: "exact", head: true }).eq("user_id", user.id),
        isAdminUser ? supabase.from("user_subscriptions").select("*", { count: "exact", head: true }) : Promise.resolve({ count: 0, error: null }),
        isAdminUser ? supabase.from("orders").select("*", { count: "exact", head: true }).in("status", ["pending", "processing"]) : Promise.resolve({ count: 0, error: null }),
        isAdminUser ? supabase.from("job_applications").select("*", { count: "exact", head: true }).eq("status", "pending") : Promise.resolve({ count: 0, error: null }),
      ]);

      const extractCount = (result: PromiseSettledResult<any>): number => {
        if (result.status === "fulfilled" && !result.value.error) return result.value.count || 0;
        return 0;
      };

      if (mountedRef.current) {
        setCounts({
          users: extractCount(usersResult), reviews: extractCount(reviewsResult), comments: extractCount(commentsResult),
          services: extractCount(servicesResult), notifications: extractCount(notificationsResult),
          subscriptions: extractCount(subscriptionsResult), orders: extractCount(ordersResult),
          cart: extractCount(cartResult), adminSubscriptions: extractCount(adminSubscriptionsResult),
          adminOrders: extractCount(adminOrdersResult), careers: extractCount(careersResult),
        });
      }
    } catch (error) {
      console.error("[Sidebar] Error fetching counts:", error);
    } finally {
      if (mountedRef.current) setCountsLoading(false);
    }
  }, [user?.id, supabase, isAdminUser]);

  useEffect(() => {
    mountedRef.current = true;
    setMounted(true);
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (mounted && user) fetchCounts();
  }, [mounted, user, fetchCounts]);

  useEffect(() => {
    if (!mounted || !user) return;
    const interval = setInterval(fetchCounts, 30000);
    return () => clearInterval(interval);
  }, [mounted, user, fetchCounts]);

  useEffect(() => {
    if (!user || !mounted) return;
    const tablesToWatch = isAdminUser
      ? ["services", "reviews", "article_comments", "notifications", "user_subscriptions", "orders", "job_applications"]
      : ["notifications", "user_subscriptions", "orders", "cart_items"];

    const channels = tablesToWatch.map((table) => {
      const channelName = `sidebar-${table}-${user.id}`;
      return supabase.channel(channelName)
        .on("postgres_changes", { event: "*", schema: "public", table }, () => {
          console.log(`[Sidebar] ${table} changed, refreshing counts...`);
          fetchCounts();
        })
        .subscribe((status: RealtimeSubscribeStatus) => {
          if (status === "SUBSCRIBED") setRealtimeConnected(true);
          else if (status === "CHANNEL_ERROR") console.error(`[Sidebar] Channel ${table} error`);
        });
    });

    return () => {
      channels.forEach((channel) => supabase.removeChannel(channel));
      setRealtimeConnected(false);
    };
  }, [user, mounted, supabase, isAdminUser, fetchCounts]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [mobileOpen]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut();
      router.replace("/login");
    } catch (error) {
      console.error("[Sidebar] Logout error:", error);
      toast.error("Logout gagal", { description: "Silakan coba lagi" });
    }
  }, [signOut, router]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0a0e1a] border-r border-gray-800/60">
      <div className={cn("flex items-center gap-3 px-4 h-16 border-b border-gray-800/60", collapsed && "justify-center")}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/20">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          {!collapsed && (
            <div>
              <h2 className="font-bold text-white text-sm tracking-tight">Riz.Net</h2>
              <div className="flex items-center gap-1.5">
                <p className="text-[10px] text-gray-500 font-medium">Dashboard</p>
                {realtimeConnected && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
              </div>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className={cn("ml-auto p-1.5 rounded-lg hover:bg-gray-800/50 transition-colors", collapsed && "ml-0")}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} className="text-gray-500" /> : <ChevronLeft size={16} className="text-gray-500" />}
        </button>
        <button onClick={onMobileClose} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-800/50 transition-colors" aria-label="Close menu">
          <X size={16} className="text-gray-500" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-6 scrollbar-thin" role="navigation" aria-label="Main navigation">
        {filteredMenuSections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{section.title}</p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = isMenuItemActive(pathname, item.href);
                const badgeCount = item.countKey ? counts[item.countKey] : undefined;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onMobileClose}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                      collapsed ? "justify-center" : "",
                      isActive
                        ? "bg-green-500/10 text-green-400 border border-green-500/20 shadow-lg shadow-green-900/10"
                        : "text-gray-400 hover:bg-gray-800/40 hover:text-white border border-transparent"
                    )}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={item.label}
                  >
                    <Icon size={18} className={cn("flex-shrink-0", isActive && "text-green-400")} />
                    {!collapsed && (
                      <>
                        <span className="text-sm font-medium flex-1 truncate">{item.label}</span>
                        {item.isNew && (
                          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full uppercase flex-shrink-0">NEW</span>
                        )}
                        {badgeCount !== undefined && badgeCount > 0 && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-green-500/10 text-green-400 border border-green-500/20 rounded-full flex-shrink-0">
                            {countsLoading ? <RefreshCw className="w-2.5 h-2.5 animate-spin" /> : formatCount(badgeCount)}
                          </span>
                        )}
                        {item.requiresSuperAdmin && <Crown size={12} className="text-yellow-500 flex-shrink-0" aria-label="Super admin only" />}
                      </>
                    )}
                    {collapsed && (
                      <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 border border-gray-800 text-white text-xs rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{item.label}</span>
                          {item.isNew && <span className="px-1 py-0.5 text-[8px] bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full uppercase">NEW</span>}
                          {badgeCount !== undefined && badgeCount > 0 && (
                            <span className="px-1.5 py-0.5 text-[9px] bg-green-500 text-white rounded-full">{formatCount(badgeCount)}</span>
                          )}
                          {item.requiresSuperAdmin && <Crown size={10} className="text-yellow-500" aria-label="Super admin only" />}
                        </div>
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className={cn("p-3 border-t border-gray-800/60", collapsed && "flex flex-col items-center gap-2")}>
        {collapsed ? (
          <>
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-700" />
            ) : (
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs ring-2",
                isSuperAdminUser ? "bg-gradient-to-br from-yellow-500 to-orange-600 ring-yellow-500/30" :
                isAdminUser ? "bg-gradient-to-br from-red-500 to-rose-600 ring-red-500/30" :
                "bg-gradient-to-br from-green-400 to-green-600 ring-green-500/30"
              )}>
                {userInitial}
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-3 p-2 rounded-xl bg-gray-900/50 border border-gray-800/50">
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-700" />
            ) : (
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs ring-2",
                isSuperAdminUser ? "bg-gradient-to-br from-yellow-500 to-orange-600 ring-yellow-500/30" :
                isAdminUser ? "bg-gradient-to-br from-red-500 to-rose-600 ring-red-500/30" :
                "bg-gradient-to-br from-green-400 to-green-600 ring-green-500/30"
              )}>
                {userInitial}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate flex items-center gap-1">
                {userName}
                {isSuperAdminUser && <Crown className="w-3 h-3 text-yellow-500 flex-shrink-0" />}
              </p>
              <div className="flex items-center gap-1.5">
                <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                {profile?.two_factor_enabled && <ShieldCheck className="w-3 h-3 text-green-500 flex-shrink-0" />}
                {realtimeConnected && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
              </div>
            </div>
            <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-gray-800/50 transition-colors" aria-label="Logout" title="Logout">
              <LogOut size={16} className="text-gray-500 hover:text-red-400 transition-colors" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-in fade-in duration-200" onClick={onMobileClose} aria-hidden="true" />
      )}
      <aside className={cn("lg:hidden fixed inset-y-0 left-0 w-72 bg-[#0a0e1a] z-50 transform transition-transform duration-300 ease-out border-r border-gray-800/60", mobileOpen ? "translate-x-0" : "-translate-x-full")} aria-label="Mobile navigation">
        {sidebarContent}
      </aside>
      <aside className={cn("hidden lg:flex fixed inset-y-0 left-0 flex-col transition-all duration-300 ease-out z-30", collapsed ? "w-16" : "w-64")} aria-label="Desktop navigation">
        {sidebarContent}
      </aside>
    </>
  );
}