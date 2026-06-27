"use client";

import { ReactNode, useState, useMemo, useEffect, useCallback } from "react";
import { Sidebar } from "./Sidebar";
import { DashboardNavbar } from "./DashboardNavbar";
import { Breadcrumb } from "./Breadcrumb";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const ADMIN_EMAILS = ["rizelwinhaner@gmail.com"];

interface DashboardLayoutProps {
  children: ReactNode;
  user?: any;
  role?: string;
  profile?: any;
  devMode?: boolean;
}

export function DashboardLayout({ children, user, role, profile, devMode }: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>(role || "user");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(!role);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    const saved = localStorage.getItem("sidebarCollapsed");
    if (saved !== null) {
      setSidebarCollapsed(saved === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebarCollapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  useEffect(() => {
    if (role) {
      setUserRole(role);
      setIsAdmin(role === "admin" || role === "super_admin");
      setIsLoading(false);
      return;
    }

    async function fetchRoleAndAdmin() {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        
        if (!authUser) {
          router.push("/login?redirect=/dashboard");
          return;
        }

        const isAdminByEmail = authUser.email && ADMIN_EMAILS.includes(authUser.email.toLowerCase());
        
        if (isAdminByEmail) {
          setUserRole("admin");
          setIsAdmin(true);
          setIsLoading(false);
          return;
        }

        const { data: profileData } = await supabase
          .from("profiles")
          .select("role, is_admin")
          .eq("id", authUser.id)
          .single();

        if (profileData) {
          const isUserAdmin = 
            profileData.role === "admin" || 
            profileData.role === "super_admin" ||
            profileData.is_admin === true;
          
          setUserRole(profileData.role || "customer");
          setIsAdmin(isUserAdmin);
        } else {
          setUserRole("customer");
          setIsAdmin(false);
        }
      } catch (error) {
        console.error("Error fetching role:", error);
        setUserRole("customer");
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRoleAndAdmin();
  }, [role, supabase, router]);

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
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        setSidebarCollapsed((prev) => !prev);
      }
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl animate-pulse" />
            <Loader2 className="relative w-12 h-12 animate-spin text-blue-500 mx-auto" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">Loading Dashboard</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Preparing your workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {devMode && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-purple-500/20 backdrop-blur-sm">
          <div className="px-4 py-1.5 text-center">
            <p className="text-xs font-medium text-purple-600 dark:text-purple-400">
              ⚠️ Development Mode • Data may not persist
            </p>
          </div>
        </div>
      )}

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        role={userRole}
        mobileOpen={mobileMenuOpen}
        onMobileClose={closeMobileMenu}
      />

      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300 ease-out",
          sidebarCollapsed ? "lg:pl-16" : "lg:pl-64",
          devMode && "mt-7"
        )}
      >
        <DashboardNavbar 
          onMenuClick={toggleMobileMenu}
          user={user}
          role={userRole}
          profile={profile}
          isAdmin={isAdmin}
        />

        <main className="flex-1" role="main">
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] mx-auto">
            <Breadcrumb />
            <div className="mt-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {children}
            </div>
          </div>
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-4 mt-auto">
          <div className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <p>© 2026 Riz.Net. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a href="/privacy" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
                <a href="/terms" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
                <a href="/help" className="hover:text-slate-900 dark:hover:text-white transition-colors">Help</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}