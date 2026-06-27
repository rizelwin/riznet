"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogOut, User, Settings, Shield, Loader2, LayoutDashboard } from "lucide-react";
import { toast } from "sonner";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export default function UserMenu() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    const fetchUser = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          setUser(null);
          setLoading(false);
          return;
        }

        setUser(session?.user ?? null);
        setLoading(false);
      } catch (error) {
        if (!mounted) return;
        setUser(null);
        setLoading(false);
      }
    };

    fetchUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        setUser(session?.user ?? null);
      } else if (event === "SIGNED_OUT") {
        setUser(null);
      }

      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      toast.success("Logged out successfully", {
        description: "See you again!",
      });

      router.push("/");
      router.refresh();
    } catch (error: any) {
      toast.error("Logout failed", {
        description: error?.message || "Please try again",
      });
    } finally {
      setLoggingOut(false);
    }
  };

  const isAdmin = user?.email === "rizelwinhaner@gmail.com" ||
                  user?.user_metadata?.role === "admin" ||
                  user?.user_metadata?.role === "super_admin";

  const userName = user?.user_metadata?.full_name ||
                   user?.user_metadata?.name ||
                   user?.email?.split("@")[0] ||
                   "User";

  const userAvatar = user?.user_metadata?.avatar_url ||
                     user?.user_metadata?.picture ||
                     user?.user_metadata?.avatar;

  if (loading) {
    return (
      <div className="w-10 h-10 rounded-full bg-gray-700 animate-pulse"/>
    );
  }

  if (!user) {
    return (
      <Button
        onClick={() => router.push("/login")}
        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 transition-all"
      >
        Sign In
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-10 w-10 rounded-full p-0 hover:bg-gray-800 transition-all"
          aria-label="User menu"
        >
          <Avatar className="h-10 w-10 border-2 border-emerald-500/50">
            <AvatarImage
              src={userAvatar || ""}
              alt={userName}
              className="object-cover"
            />
            <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-cyan-600 text-white font-semibold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-56 bg-gray-900 border-gray-800 text-white"
        align="end"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userName}</p>
            <p className="text-xs leading-none text-gray-400">{user.email}</p>
            {isAdmin && (
              <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-1">
                <Shield className="h-3 w-3"/>
                Admin Access
              </span>
            )}
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-gray-800"/>

        <DropdownMenuItem
          onClick={() => router.push("/dashboard")}
          className="cursor-pointer hover:bg-gray-800 focus:bg-gray-800 transition-colors"
        >
          <LayoutDashboard className="mr-2 h-4 w-4"/>
          <span>Dashboard</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => router.push("/settings")}
          className="cursor-pointer hover:bg-gray-800 focus:bg-gray-800 transition-colors"
        >
          <Settings className="mr-2 h-4 w-4"/>
          <span>Settings</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-gray-800"/>

        <DropdownMenuItem
          onClick={handleLogout}
          disabled={loggingOut}
          className="cursor-pointer hover:bg-red-900/30 focus:bg-red-900/30 text-red-400 transition-colors"
        >
          {loggingOut ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
          ) : (
            <LogOut className="mr-2 h-4 w-4"/>
          )}
          <span>{loggingOut ? "Logging out..." : "Log out"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}