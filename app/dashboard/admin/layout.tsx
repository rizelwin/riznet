"use client";

import { ReactNode, useEffect, useState, useMemo, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2, ShieldAlert, Crown, Shield, LogOut } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/hooks/useAuth";
import { logAdminAccess } from "@/lib/security/audit";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import type { RealtimeSubscribeStatus } from "@/types";

interface AdminGroupLayoutProps {
  children: ReactNode;
}

type AuthStatus = "loading" | "authorized" | "unauthorized";

interface PostgresChangePayload<T = Record<string, any>> {
  schema: string;
  table: string;
  commit_timestamp: string;
  eventType: string;
  new: T;
  old: Record<string, any>;
  errors: any[];
}

export default function AdminGroupLayout({ children }: AdminGroupLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);

  const { user, profile, loading, isAdmin, isSuperAdmin, signOut } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [status, setStatus] = useState<AuthStatus>("loading");
  const [mounted, setMounted] = useState(false);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || loading) return;

    if (!user) {
      console.warn("[AdminLayout] User not authenticated, redirecting to login");
      toast.error("Sesi berakhir", {
        description: "Silakan login kembali untuk mengakses admin panel",
      });
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      setStatus("unauthorized");
      return;
    }

    if (isAdminUser) {
      setStatus("authorized");
      
      if (profile) {
        logAdminAccess(profile.id, pathname);
      }
    } else {
      console.warn("[AdminLayout] User is not admin, redirecting to dashboard");
      toast.error("Akses ditolak", {
        description: "Anda tidak memiliki izin untuk mengakses halaman ini",
      });
      router.replace("/dashboard");
      setStatus("unauthorized");
    }
  }, [mounted, loading, user, profile, isAdminUser, router, pathname]);

  useEffect(() => {
    if (!user || !mounted || !isAdminUser) return;

    const channel = supabase
      .channel(`admin-role-check-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "profiles",
          filter: `id=eq.${user.id}`,
        },
        (payload: PostgresChangePayload<{ role?: string; is_admin?: boolean }>) => {
          console.log("[AdminLayout] Profile updated, checking role...");
          
          const updatedProfile = payload.new;
          const isStillAdmin =
            updatedProfile.role === "admin" ||
            updatedProfile.role === "super_admin" ||
            updatedProfile.is_admin === true;

          if (!isStillAdmin) {
            toast.error("Akses admin dicabut", {
              description: "Role Anda telah diubah, silakan login kembali",
              duration: 10000,
            });
            
            setTimeout(() => {
              router.replace("/dashboard");
            }, 2000);
          }
        }
      )
      .subscribe((status: RealtimeSubscribeStatus) => {
        if (status === "SUBSCRIBED") {
          setRealtimeConnected(true);
        } else if (status === "CHANNEL_ERROR") {
          setRealtimeConnected(false);
          console.error("[AdminLayout] Realtime channel error");
        }
      });

    return () => {
      supabase.removeChannel(channel);
      setRealtimeConnected(false);
    };
  }, [user, mounted, isAdminUser, supabase, router]);

  const handleEmergencyLogout = useCallback(async () => {
    try {
      await signOut();
      router.replace("/login");
    } catch (error) {
      console.error("[AdminLayout] Emergency logout error:", error);
      toast.error("Gagal logout", {
        description: "Silakan coba lagi",
      });
    }
  }, [signOut, router]);

  if (!mounted || loading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-[#00d4aa]/20 blur-xl animate-pulse" />
            <Loader2 className="relative w-12 h-12 animate-spin text-[#00d4aa] mx-auto" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Memverifikasi akses admin...
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Checking permissions
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (status === "unauthorized") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 text-center border border-red-200 dark:border-red-800">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Akses Ditolak
          </h2>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Anda tidak memiliki izin untuk mengakses halaman ini.
            <br />
            Hanya administrator yang dapat mengakses panel admin.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="w-full px-4 py-2 bg-[#00d4aa] hover:bg-[#00b894] text-white rounded-lg transition-colors text-sm font-medium"
            >
              Kembali ke Dashboard
            </button>
            
            <button
              onClick={handleEmergencyLogout}
              className="w-full px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Butuh bantuan?{" "}
              <a
                href="/help"
                className="text-[#00d4aa] hover:text-[#00b894] font-medium"
              >
                Hubungi Support
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {isSuperAdminUser && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 hidden lg:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-full backdrop-blur-sm">
          <Crown className="w-3.5 h-3.5 text-yellow-500" />
          <span className="text-xs font-semibold text-yellow-700 dark:text-yellow-400">
            Super Admin Mode
          </span>
          {realtimeConnected && (
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          )}
        </div>
      )}

      {isAdminUser && !isSuperAdminUser && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 hidden lg:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30 rounded-full backdrop-blur-sm">
          <Shield className="w-3.5 h-3.5 text-red-500" />
          <span className="text-xs font-semibold text-red-700 dark:text-red-400">
            Admin Mode
          </span>
          {realtimeConnected && (
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          )}
        </div>
      )}

      {children}
    </>
  );
}