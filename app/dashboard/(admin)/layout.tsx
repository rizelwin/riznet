"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

const ADMIN_EMAILS = ["rizelwinhaner@gmail.com"];

export default function AdminGroupLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "authorized" | "unauthorized">("loading");
  const supabase = createClient();

  useEffect(() => {
    async function checkAdmin() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          router.replace("/login?redirect=/dashboard");
          setStatus("unauthorized");
          return;
        }

        if (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
          setStatus("authorized");
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("role, is_admin")
          .eq("id", user.id)
          .single();

        const isUserAdmin = 
          profile?.role === "admin" || 
          profile?.role === "super_admin" ||
          profile?.is_admin === true;

        if (isUserAdmin) {
          setStatus("authorized");
        } else {
          router.replace("/dashboard");
          setStatus("unauthorized");
        }
      } catch (error) {
        console.error("Error checking admin role:", error);
        router.replace("/login");
        setStatus("unauthorized");
      }
    }

    checkAdmin();
  }, [supabase, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 animate-spin text-blue-500 mx-auto" />
          <p className="text-sm font-medium text-slate-900 dark:text-white">Checking Permissions...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthorized") {
    return null; 
  }

  return <>{children}</>;
}