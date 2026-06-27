"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Home,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useMemo, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  href: string;
  roles: string[];
  countKey?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  role: string;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const menuSections: MenuSection[] = [
  {
    title: "Overview",
    items: [
      { icon: Home, label: "Homepage", href: "/", roles: ["admin", "super_admin", "technician", "customer"] },
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", roles: ["admin", "super_admin", "technician", "customer"] },
      { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics", roles: ["admin", "super_admin"] },
      { icon: Activity, label: "Activity", href: "/dashboard/activity", roles: ["admin", "super_admin", "technician"] },
    ],
  },
  {
    title: "Management",
    items: [
      { icon: Users, label: "Users", href: "/dashboard/users", roles: ["admin", "super_admin"], countKey: "users" },
      { icon: Star, label: "Reviews", href: "/dashboard/reviews", roles: ["admin", "super_admin"], countKey: "reviews" },
      { icon: MessageSquare, label: "Comments", href: "/dashboard/comments", roles: ["admin", "super_admin"], countKey: "comments" },
      { icon: Wrench, label: "My Services", href: "/dashboard/services", roles: ["admin", "super_admin", "technician", "customer"], countKey: "services" },
    ],
  },
  {
    title: "Communication",
    items: [
      { icon: Bell, label: "Notifications", href: "/dashboard/notifications", roles: ["admin", "super_admin", "technician", "customer"], countKey: "notifications" },
      { icon: Megaphone, label: "Announcements", href: "/dashboard/announcements", roles: ["admin", "super_admin"] },
      { icon: MessageCircle, label: "Feedback", href: "/dashboard/feedback", roles: ["admin", "super_admin"] },
    ],
  },
  {
    title: "System",
    items: [
      { icon: Database, label: "Database", href: "/dashboard/database", roles: ["admin", "super_admin"] },
      { icon: Tag, label: "Promos", href: "/dashboard/promos", roles: ["admin", "super_admin"] },
      { icon: Shield, label: "Maintenance", href: "/dashboard/maintenance", roles: ["admin", "super_admin"] },
      { icon: Settings, label: "Settings", href: "/dashboard/settings", roles: ["admin", "super_admin", "customer"] },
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

export function Sidebar({ collapsed, onToggle, role, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const supabase = useMemo(() => createClient(), []);

  const filteredMenuSections = useMemo(() => {
    return menuSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => item.roles.includes(role)),
      }))
      .filter((section) => section.items.length > 0);
  }, [role]);

  // Fetch counts with error handling
  useEffect(() => {
    async function fetchCounts() {
      try {
        const isAdmin = role === "admin" || role === "super_admin";
        
        const queries = [
          supabase.from("profiles").select("*", { count: "exact", head: true }),
          supabase.from("reviews").select("*", { count: "exact", head: true }).eq("is_deleted", false),
          supabase.from("comments").select("*", { count: "exact", head: true }).eq("is_deleted", false),
        ];

        if (isAdmin) {
          queries.push(
            supabase.from("services").select("*", { count: "exact", head: true }).in("status", ["pending", "in-progress"])
          );
          queries.push(
            supabase.from("notifications").select("*", { count: "exact", head: true }).eq("is_read", false)
          );
        } else {
          queries.push(
            supabase.from("services").select("*", { count: "exact", head: true }).eq("customer_id", currentUser?.id)
          );
          queries.push(
            supabase.from("notifications").select("*", { count: "exact", head: true }).eq("user_id", currentUser?.id).eq("is_read", false)
          );
        }

        const results = await Promise.all(queries);

        setCounts({
          users: results[0].count || 0,
          reviews: results[1].count || 0,
          comments: results[2].count || 0,
          services: results[3].count || 0,
          notifications: results[4]?.count || 0,
        });
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    }

    if (currentUser) {
      fetchCounts();
      const interval = setInterval(fetchCounts, 30000);
      return () => clearInterval(interval);
    }
  }, [supabase, currentUser, role]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Fetch user data
  useEffect(() => {
    async function fetchUser() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setCurrentUser(user);
          const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
          setUserProfile(profile);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    }
    fetchUser();
  }, [supabase]);

  const userName = userProfile?.name || currentUser?.user_metadata?.full_name || currentUser?.email?.split("@")[0] || "User";
  const userRole = userProfile?.role || role || "user";
  const userAvatar = userProfile?.avatar_url || currentUser?.user_metadata?.avatar_url;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }, [supabase]);

  const formatCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800">
      <div
        className={cn(
          "flex items-center gap-3 px-4 h-16 border-b border-slate-200 dark:border-slate-800",
          collapsed && "justify-center"
        )}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          {!collapsed && (
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">Riz.Net</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Dashboard</p>
            </div>
          )}
        </div>

        <button
          onClick={onToggle}
          className={cn(
            "ml-auto p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors",
            collapsed && "ml-0"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} className="text-slate-500"/> : <ChevronLeft size={16} className="text-slate-500" />}
        </button>

        <button
          onClick={onMobileClose}
          className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close menu"
        >
          <X size={16} className="text-slate-500"/>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-6" role="navigation" aria-label="Main navigation">
        {filteredMenuSections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {section.title}
              </p>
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
                      "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                      collapsed ? "justify-center" : "",
                      isActive
                        ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon size={18} className="flex-shrink-0"/>
                    {!collapsed && (
                      <>
                        <span className="text-sm flex-1">{item.label}</span>
                        {badgeCount !== undefined && badgeCount > 0 && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 rounded-full">
                            {formatCount(badgeCount)}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 dark:bg-slate-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                        {item.label}
                        {badgeCount !== undefined && badgeCount > 0 && (
                          <span className="ml-2 px-1.5 py-0.5 text-[9px] bg-blue-500 text-white rounded-full">
                            {formatCount(badgeCount)}
                          </span>
                        )}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className={cn("p-3 border-t border-slate-200 dark:border-slate-800", collapsed && "flex flex-col items-center gap-2")}>
        {collapsed ? (
          <>
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover"/>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-xs">
                {userInitial}
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-900">
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover"/>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-xs">
                {userInitial}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{userName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{userRole}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Logout"
            >
              <LogOut size={16} className="text-slate-500"/>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 animate-in fade-in duration-200"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          "lg:hidden fixed inset-y-0 left-0 w-72 bg-white dark:bg-slate-950 z-50 transform transition-transform duration-300 ease-out border-r border-slate-200 dark:border-slate-800",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>

      <aside
        className={cn(
          "hidden lg:flex fixed inset-y-0 left-0 flex-col transition-all duration-300 ease-out z-30",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}