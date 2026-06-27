"use client";

import { Bell, Search, Moon, Sun, Command, Sparkles, User, LogOut, Settings, HelpCircle, X, ChevronDown, Menu, LayoutDashboard, Users, Star, MessageSquare, Wrench, BarChart3, Activity, Bell as BellIcon, Megaphone, MessageCircle, Database, Tag, Shield } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import Link from "next/link";

const ADMIN_EMAILS = ["rizelwinhaner@gmail.com"];

interface DashboardNavbarProps {
  onMenuClick?: () => void;
  user?: any;
  role?: string;
  profile?: any;
  isAdmin?: boolean;
}

interface SearchResult {
  label: string;
  href: string;
  icon: any;
  category: string;
  keywords?: string[];
}

export function DashboardNavbar({ 
  onMenuClick,
  user: propUser,
  role: propRole,
  profile: propProfile,
  isAdmin: propIsAdmin,
}: DashboardNavbarProps) {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [selectedResultIndex, setSelectedResultIndex] = useState(0);
  const [currentUser, setCurrentUser] = useState<any>(propUser || null);
  const [userProfile, setUserProfile] = useState<any>(propProfile || null);
  const [userRole, setUserRole] = useState<string>(propRole || "user");
  const [isAdmin, setIsAdmin] = useState<boolean>(propIsAdmin || false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (propUser) setCurrentUser(propUser);
    if (propProfile) setUserProfile(propProfile);
    if (propRole) setUserRole(propRole);
    if (propIsAdmin !== undefined) setIsAdmin(propIsAdmin);
  }, [propUser, propProfile, propRole, propIsAdmin]);

  const dashboardSearchIndex: SearchResult[] = useMemo(() => [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, category: "Overview", keywords: ["home", "main"] },
    { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3, category: "Overview", keywords: ["stats", "charts", "metrics"] },
    { label: "Activity", href: "/dashboard/activity", icon: Activity, category: "Overview", keywords: ["log", "history"] },
    { label: "Users", href: "/dashboard/users", icon: Users, category: "Management", keywords: ["people", "members"] },
    { label: "Reviews", href: "/dashboard/reviews", icon: Star, category: "Management", keywords: ["feedback", "ratings"] },
    { label: "Comments", href: "/dashboard/comments", icon: MessageSquare, category: "Management", keywords: ["discussions"] },
    { label: "My Services", href: "/dashboard/services", icon: Wrench, category: "Management", keywords: ["repairs", "jobs"] },
    { label: "Notifications", href: "/dashboard/notifications", icon: BellIcon, category: "Communication", keywords: ["alerts", "messages"] },
    { label: "Announcements", href: "/dashboard/announcements", icon: Megaphone, category: "Communication", keywords: ["broadcasts"] },
    { label: "Feedback", href: "/dashboard/feedback", icon: MessageCircle, category: "Communication", keywords: ["suggestions"] },
    { label: "Database", href: "/dashboard/database", icon: Database, category: "System", keywords: ["data", "storage"] },
    { label: "Promos", href: "/dashboard/promos", icon: Tag, category: "System", keywords: ["discounts", "coupons"] },
    { label: "Maintenance", href: "/dashboard/maintenance", icon: Shield, category: "System", keywords: ["updates", "security"] },
    { label: "Settings", href: "/dashboard/settings", icon: Settings, category: "System", keywords: ["preferences", "config"] },
  ], []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return dashboardSearchIndex.filter(item => 
      item.label.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.keywords?.some(kw => kw.toLowerCase().includes(query))
    );
  }, [searchQuery, dashboardSearchIndex]);

  useEffect(() => {
    setSelectedResultIndex(0);
  }, [searchResults]);

  useEffect(() => {
    setMounted(true);
    
    if (propUser && propProfile && propRole) return;
    
    async function fetchUser() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setCurrentUser(user);
          
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();
          
          setUserProfile(profile);
          
          const isAdminByEmail = user.email && ADMIN_EMAILS.includes(user.email.toLowerCase());
          
          if (isAdminByEmail) {
            setUserRole("admin");
            setIsAdmin(true);
            return;
          }
          
          if (profile) {
            const isUserAdmin = 
              profile.role === "admin" || 
              profile.role === "super_admin" ||
              profile.is_admin === true;
            
            setUserRole(profile.role || "user");
            setIsAdmin(isUserAdmin);
          }
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    }
    fetchUser();
  }, [supabase, propUser, propProfile, propRole]);

  useEffect(() => {
    async function fetchUnreadCount() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { count } = await supabase
            .from("notifications")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .eq("is_read", false);
          setUnreadCount(count || 0);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [supabase]);

  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      setTimeout(() => { searchInputRef.current?.focus(); }, 100);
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

  const handleSearchKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedResultIndex((prev) => Math.min(prev + 1, searchResults.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedResultIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && searchResults[selectedResultIndex]) {
      e.preventDefault();
      router.push(searchResults[selectedResultIndex].href);
      setShowSearch(false);
      setSearchQuery("");
    }
  }, [searchResults, selectedResultIndex, router]);

  useEffect(() => {
    if (searchResultsRef.current) {
      const selectedElement = searchResultsRef.current.children[selectedResultIndex] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }, [selectedResultIndex]);

  const userName = userProfile?.name || currentUser?.user_metadata?.full_name || currentUser?.email?.split('@')[0] || "User";
  const userAvatar = userProfile?.avatar_url || currentUser?.user_metadata?.avatar_url;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "U";

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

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
            <Menu size={20} className="text-slate-600 dark:text-slate-300"/>
          </button>

          <div className="hidden lg:block w-64 flex-shrink-0"/>

          <div className="flex-1 max-w-xl">
            <button
              onClick={() => setShowSearch(true)}
              className="w-full flex items-center gap-3 bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              aria-label="Search dashboard"
            >
              <Search size={16} className="text-slate-400 group-hover:text-slate-500"/>
              <span className="flex-1 text-left">Search dashboard...</span>
              <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-1.5 font-mono text-[10px] font-medium text-slate-500">
                <Command size={10}/>
                K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button 
              onClick={() => router.push("/help")}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-medium hover:from-blue-600 hover:to-indigo-700 transition-all shadow-sm hover:shadow-md"
            >
              <Sparkles size={16}/>
              <span>AI Help</span>
            </button>

            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
              >
                <Bell size={20} className="text-slate-600 dark:text-slate-300"/>
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full ring-2 ring-white dark:ring-slate-950">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
                    </p>
                  </div>
                  <div className="p-8 text-center text-sm text-slate-500">
                    <Bell size={32} className="mx-auto mb-3 opacity-20"/>
                    <p>No new notifications</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={20} className="text-slate-300"/>
              ) : (
                <Moon size={20} className="text-slate-600"/>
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
                  <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-full object-cover"/>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                    {userInitial}
                  </div>
                )}
                <ChevronDown size={16} className={cn("text-slate-500 transition-transform", showUserMenu && "rotate-180")}/>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{userName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{currentUser?.email}</p>
                    <div className="mt-2 flex items-center gap-2">
                      {isAdmin ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-sm">
                          <Shield size={10} />
                          Administrator
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 capitalize">
                          {userRole}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-2 space-y-1">
                    <button 
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/settings");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <User size={16} className="text-slate-500"/>
                      Profile
                    </button>
                    
                    <button 
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/settings");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Settings size={16} className="text-slate-500"/>
                      Settings
                    </button>
                    
                    <button 
                      onClick={() => {
                        setShowUserMenu(false);
                        router.push("/help");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left text-sm text-slate-700 dark:text-slate-300"
                    >
                      <HelpCircle size={16} className="text-slate-500"/>
                      Help
                    </button>
                  </div>
                  <div className="p-2 border-t border-slate-200 dark:border-slate-800">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors text-left text-sm text-red-600 dark:text-red-400"
                    >
                      <LogOut size={16}/>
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
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-[20vh] px-4 animate-in fade-in duration-200" 
          onClick={() => setShowSearch(false)}
        >
          <div 
            className="w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <Search size={20} className="text-slate-400"/>
              <input
                ref={searchInputRef}
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search dashboard..."
                className="flex-1 bg-transparent outline-none text-base text-slate-900 dark:text-white placeholder:text-slate-400"
                aria-label="Search"
              />
              <button 
                type="button" 
                onClick={() => setShowSearch(false)} 
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close search"
              >
                <X size={16} className="text-slate-400"/>
              </button>
            </div>
            
            <div ref={searchResultsRef} className="max-h-96 overflow-y-auto">
              {searchQuery.trim() === "" ? (
                <div className="p-6">
                  <div className="text-center py-8 text-sm text-slate-500">
                    <Command size={32} className="mx-auto mb-3 opacity-20"/>
                    <p className="font-medium text-slate-700 dark:text-slate-300">Type to search</p>
                    <p className="text-xs mt-1 opacity-75">Find pages, settings, and more in dashboard</p>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
                    <p className="text-xs font-medium text-slate-500 mb-2">Quick Links</p>
                    <div className="grid grid-cols-2 gap-2">
                      {dashboardSearchIndex.slice(0, 6).map((result) => {
                        const Icon = result.icon;
                        return (
                          <Link
                            key={result.href}
                            href={result.href}
                            onClick={() => setShowSearch(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-sm"
                          >
                            <Icon size={14} className="text-slate-400"/>
                            <span className="text-slate-700 dark:text-slate-300">{result.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="p-6">
                  <div className="text-center py-8 text-sm text-slate-500">
                    <Search size={32} className="mx-auto mb-3 opacity-20"/>
                    <p className="font-medium text-slate-700 dark:text-slate-300">No results found</p>
                    <p className="text-xs mt-1 opacity-75">Try different keywords</p>
                  </div>
                </div>
              ) : (
                <div className="p-2">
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
                            ? "bg-blue-50 dark:bg-blue-500/10" 
                            : "hover:bg-slate-100 dark:hover:bg-slate-900"
                        )}
                      >
                        <div className={cn(
                          "p-2 rounded-lg transition-colors",
                          isSelected 
                            ? "bg-blue-100 dark:bg-blue-500/20" 
                            : "bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20"
                        )}>
                          <Icon className={cn(
                            "transition-colors",
                            isSelected 
                              ? "text-blue-600 dark:text-blue-400" 
                              : "text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                          )} size={16}/>
                        </div>
                        <div className="flex-1">
                          <p className={cn(
                            "text-sm font-medium",
                            isSelected ? "text-blue-900 dark:text-blue-100" : "text-slate-900 dark:text-white"
                          )}>{result.label}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{result.category}</p>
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
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">↵</kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">esc</kbd>
                  Close
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}