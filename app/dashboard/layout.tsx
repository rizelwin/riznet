import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardLayout } from "./_components/layout/DashboardLayout";
import { isDevMode, getDevUser } from "@/lib/dev-mode";
import './dashboard.css';
import { AuthGuard } from '@/components/AuthGuard';

export const metadata = {
  title: "Dashboard | Riz.Net",
  description: "Manage your workspace, services, and account settings",
  robots: "noindex, nofollow",
};

interface DashboardLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayoutRoute({ children }: DashboardLayoutProps) {
  // Dev mode
  if (isDevMode()) {
    const devUser = getDevUser();
    
    const user = devUser || {
      id: "dev-fallback-uuid",
      email: "dev@riznet.local",
      user_metadata: {
        full_name: "Developer",
        avatar_url: "",
      },
    };
    
    const role = devUser?.role || "admin";
    
    return (
      <DashboardLayout user={user as any} role={role} devMode={true}>
        {children}
      </DashboardLayout>
    );
  }

  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      redirect("/login?redirect=/dashboard");
    }

    let userRole = "customer";
    let profile = null;
    let isAdmin = false;
    
    try {
      const adminEmails = ['rizelwinhaner@gmail.com'];
      const userEmail = user.email?.trim().toLowerCase() || '';
      
      if (adminEmails.includes(userEmail)) {
        isAdmin = true;
        userRole = "admin";
      }
      
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('role, is_admin, full_name, avatar_url, email')
        .eq('id', user.id)
        .maybeSingle();

      if (profileError) {
        console.warn("[Dashboard Layout] Profile fetch error:", profileError.message);
      } else if (profileData) {
        profile = profileData;
        
        if (
          profileData.role === 'admin' || 
          profileData.role === 'super_admin' || 
          profileData.is_admin === true
        ) {
          isAdmin = true;
          userRole = profileData.role || "admin";
        }
      }
      
      console.log("[Dashboard Layout] User:", {
        email: user.email,
        isAdmin,
        userRole,
        profileRole: profile?.role,
        profileIsAdmin: profile?.is_admin,
      });
    } catch (profileErr) {
      console.warn("[Dashboard Layout] Profile check failed:", profileErr);
    }

    return (
      <DashboardLayout 
        user={user} 
        role={userRole} 
        profile={{
          ...profile,
          isAdmin,
        }} 
        devMode={false}
      >
        {children}
      </DashboardLayout>
    );
  } catch (error) {
    console.error("[Dashboard Layout] Critical error:", error);
    redirect("/login?redirect=/dashboard&error=auth_failed");
  }
}