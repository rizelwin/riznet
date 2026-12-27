"use client";

import { ReactNode, useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { DashboardNavbar } from "./DashboardNavbar";
import { Breadcrumb } from "./Breadcrumb";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Crown,
  Shield,
  WifiOff,
  ArrowUp,
  Keyboard,
  X,
  Command,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/hooks/useAuth";
import { logAdminAccess } from "@/lib/security/audit";

interface DashboardLayoutProps {
  children: ReactNode;
  devMode?: boolean;
}

interface KeyboardShortcut {
  keys: string[];
  label: string;
  description: string;
  category: string;
}

const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  {
    keys: ["⌘", "K"],
    label: "Search",
    description: "Open search modal",
    category: "Navigation",
  },
  {
    keys: ["⌘", "B"],
    label: "Toggle Sidebar",
    description: "Collapse or expand sidebar",
    category: "Navigation",
  },
  {
    keys: ["Esc"],
    label: "Close",
    description: "Close modal or menu",
    category: "Navigation",
  },
  {
    keys: ["⌘", "Shift", "H"],
    label: "Help",
    description: "Open keyboard shortcuts",
    category: "General",
  },
  {
    keys: ["G", "D"],
    label: "Dashboard",
    description: "Go to dashboard",
    category: "Go To",
  },
  {
    keys: ["G", "S"],
    label: "Settings",
    description: "Go to settings",
    category: "Go To",
  },
  {
    keys: ["G", "A"],
    label: "Admin Panel",
    description: "Go to admin panel (admin only)",
    category: "Go To",
  },
];

const APP_VERSION = "2.0.0";

export function DashboardLayout({
  children,
  devMode = false,
}: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const { user, profile, signOut, isAdmin, isSuperAdmin, loading } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    try {
      const saved = localStorage.getItem("sidebarCollapsed");
      if (saved !== null) {
        setSidebarCollapsed(saved === "true");
      }
    } catch (err) {
      console.warn("[DashboardLayout] localStorage error:", err);
    }
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    try {
      localStorage.setItem("sidebarCollapsed", String(sidebarCollapsed));
    } catch (err) {
      console.warn("[DashboardLayout] localStorage error:", err);
    }
  }, [sidebarCollapsed, mounted]);

  useEffect(() => {
    if (mounted && user && isAdminUser && profile) {
      logAdminAccess(profile.id, '/dashboard/admin');
    }
  }, [mounted, user, isAdminUser, profile, pathname]);

  useEffect(() => {
    if (devMode) return;

    if (!loading && !user) {
      console.log("[DashboardLayout] No user, redirecting to login");
      toast.error("Sesi berakhir", {
        description: "Silakan login kembali",
      });
      router.replace("/login?redirect=/dashboard");
    }
  }, [loading, user, router, devMode]);

  useEffect(() => {
    if (mobileMenuOpen) {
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
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mounted) return;

    const handleOnline = () => {
      setIsOnline(true);
      toast.success("Koneksi kembali", {
        description: "Anda kembali online",
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error("Koneksi terputus", {
        description: "Beberapa fitur mungkin tidak tersedia",
        duration: 10000,
      });
    };

    setIsOnline(navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [mounted]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    setLoadingProgress(0);
    const timer1 = setTimeout(() => setLoadingProgress(30), 100);
    const timer2 = setTimeout(() => setLoadingProgress(70), 300);
    const timer3 = setTimeout(() => setLoadingProgress(100), 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [mounted, pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;

      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        setSidebarCollapsed((prev) => {
          const newState = !prev;
          toast.success(`Sidebar ${newState ? "collapsed" : "expanded"}`, {
            duration: 1500,
          });
          return newState;
        });
      }

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "H") {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
      }

      if (e.key === "Escape") {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (showShortcuts) setShowShortcuts(false);
      }

      if (e.key === "g" && !e.metaKey && !e.ctrlKey) {
        const listener = (e2: KeyboardEvent) => {
          if (e2.key === "d") {
            e2.preventDefault();
            router.push("/dashboard");
          }
          window.removeEventListener("keydown", listener);
        };
        window.addEventListener("keydown", listener);
        setTimeout(() => window.removeEventListener("keydown", listener), 1000);
      }

      if (e.key === "g" && !e.metaKey && !e.ctrlKey) {
        const listener = (e2: KeyboardEvent) => {
          if (e2.key === "s") {
            e2.preventDefault();
            router.push("/profile/settings");
          }
          window.removeEventListener("keydown", listener);
        };
        window.addEventListener("keydown", listener);
        setTimeout(() => window.removeEventListener("keydown", listener), 1000);
      }

      if (e.key === "g" && !e.metaKey && !e.ctrlKey && isAdminUser) {
        const listener = (e2: KeyboardEvent) => {
          if (e2.key === "a") {
            e2.preventDefault();
            router.push("/dashboard/admin");
          }
          window.removeEventListener("keydown", listener);
        };
        window.addEventListener("keydown", listener);
        setTimeout(() => window.removeEventListener("keydown", listener), 1000);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, showShortcuts, isAdminUser, router]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (loading || !mounted) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-[#00d4aa]/20 blur-xl animate-pulse" />
            <Loader2 className="relative w-12 h-12 animate-spin text-[#00d4aa] mx-auto" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Loading Dashboard
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Preparing your workspace...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!user && !devMode) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#00d4aa] mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#00d4aa] focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      {loadingProgress > 0 && loadingProgress < 100 && (
        <div className="fixed top-0 left-0 right-0 z-[70] h-1 bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00d4aa] to-[#00b894] transition-all duration-300 ease-out"
            style={{ width: `${loadingProgress}%` }}
          />
        </div>
      )}

      {devMode && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-purple-500/20 backdrop-blur-sm">
          <div className="px-4 py-1.5 text-center">
            <p className="text-xs font-medium text-purple-600 dark:text-purple-400">
              ⚠️ Development Mode • Data may not persist
            </p>
          </div>
        </div>
      )}

      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 z-[65] bg-red-500/10 border-b border-red-500/20 backdrop-blur-sm">
          <div className="px-4 py-1.5 text-center flex items-center justify-center gap-2">
            <WifiOff className="w-3.5 h-3.5 text-red-500" />
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              Anda sedang offline • Beberapa fitur tidak tersedia
            </p>
          </div>
        </div>
      )}

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        mobileOpen={mobileMenuOpen}
        onMobileClose={closeMobileMenu}
      />

      <div
        ref={mainRef}
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300 ease-out",
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64",
          devMode && "mt-7",
          !isOnline && "mt-7"
        )}
      >
        <DashboardNavbar onMenuClick={toggleMobileMenu} />

        <main id="main-content" className="flex-1" role="main" tabIndex={-1}>
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto">
            <Breadcrumb />
            <div className="mt-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {children}
            </div>
          </div>
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-4 mt-auto">
          <div className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2 flex-wrap">
                <p>© 2026 Riz.Net. All rights reserved.</p>

                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  v{APP_VERSION}
                </span>

                {isSuperAdminUser && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-yellow-500 to-orange-600 text-white">
                    <Crown size={10} />
                    Super Admin
                  </span>
                )}
                {isAdminUser && !isSuperAdminUser && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white">
                    <Shield size={10} />
                    Admin
                  </span>
                )}

                <span className="inline-flex items-center gap-1">
                  <span className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    isOnline ? "bg-green-500 animate-pulse" : "bg-red-500"
                  )} />
                  {isOnline ? "Online" : "Offline"}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowShortcuts(true)}
                  className="hover:text-[#00d4aa] transition-colors flex items-center gap-1"
                  title="Keyboard shortcuts (⌘+Shift+H)"
                >
                  <Keyboard size={12} />
                  <span className="hidden sm:inline">Shortcuts</span>
                </button>

                <a
                  href="/legal/privacy"
                  className="hover:text-[#00d4aa] transition-colors"
                >
                  Privacy
                </a>
                <a
                  href="/legal/terms"
                  className="hover:text-[#00d4aa] transition-colors"
                >
                  Terms
                </a>
                <a
                  href="/help"
                  className="hover:text-[#00d4aa] transition-colors"
                >
                  Help
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#00d4aa] hover:bg-[#00b894] text-white shadow-lg hover:shadow-xl transition-all animate-in fade-in zoom-in-95 duration-200"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {showShortcuts && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowShortcuts(false)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                  <Keyboard className="w-5 h-5 text-[#00d4aa]" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Keyboard Shortcuts
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Speed up your workflow
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowShortcuts(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {["Navigation", "Go To", "General"].map((category) => {
                const shortcuts = KEYBOARD_SHORTCUTS.filter(
                  (s) => s.category === category
                );
                if (shortcuts.length === 0) return null;

                return (
                  <div key={category} className="mb-6 last:mb-0">
                    <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                      {category}
                    </h3>
                    <div className="space-y-2">
                      {shortcuts.map((shortcut, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                              {shortcut.label}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {shortcut.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            {shortcut.keys.map((key, i) => (
                              <span key={i} className="flex items-center">
                                <kbd className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 min-w-[24px] text-center">
                                  {key}
                                </kbd>
                                {i < shortcut.keys.length - 1 && (
                                  <ChevronRight size={12} className="text-slate-400 mx-0.5" />
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="mt-6 p-4 rounded-lg bg-[#00d4aa]/5 border border-[#00d4aa]/20">
                <div className="flex items-start gap-3">
                  <Command className="w-5 h-5 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">
                      Pro Tip
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Tekan <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px] font-mono">⌘+K</kbd> untuk membuka command palette dan akses semua fitur dengan cepat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}