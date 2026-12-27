"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { isDevMode, getDevUser } from "@/lib/dev-mode";
import { Loader2, ShieldAlert } from "lucide-react";

interface AdminGuardProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export function AdminGuard({
  children,
  redirectTo = "/dashboard",
}: AdminGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading: authLoading, isAdmin } = useAuth();

  useEffect(() => {
    if (isDevMode()) return;
    if (authLoading) return;

    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!isAdmin) {
      console.warn(`[AdminGuard] Access denied for user: ${user.email}`);
      router.replace(redirectTo);
    }
  }, [user, authLoading, isAdmin, router, pathname, redirectTo]);

  if (authLoading) {
    return (
      <div 
        className="flex items-center justify-center min-h-screen"
        role="status"
        aria-live="polite"
      >
        <div className="text-center">
          <Loader2 
            className="w-12 h-12 animate-spin text-blue-500 mx-auto" 
            aria-hidden="true"
          />
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            {isDevMode() 
              ? '⚡ Dev Mode - Loading...' 
              : 'Memverifikasi akses admin...'
            }
          </p>
          <span className="sr-only">Memuat...</span>
        </div>
      </div>
    );
  }

  if (isDevMode()) {
    return (
      <>
        <div 
          className="fixed top-0 left-0 right-0 z-[9999] bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-center py-1 text-xs font-semibold shadow-lg"
          role="alert"
        >
          ⚠️ DEV MODE - Admin Access Bypassed | User: {getDevUser().email}
        </div>
        <div className="pt-7">
          {children}
        </div>
      </>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div 
        className="flex items-center justify-center min-h-screen p-4"
        role="alert"
        aria-live="assertive"
      >
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <ShieldAlert 
            className="w-16 h-16 text-red-500 mx-auto mb-4" 
            aria-hidden="true"
          />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Akses Ditolak
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Anda tidak memiliki izin untuk mengakses halaman ini.
          </p>
          <button
            onClick={() => router.push(redirectTo)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Kembali ke dashboard"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}