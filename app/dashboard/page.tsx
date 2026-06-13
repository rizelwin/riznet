"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MessageSquare, TrendingUp, LogOut } from "lucide-react";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalReviews: 0,
    helpfulVotes: 0,
    avgRating: 0,
  });

  const router = useRouter();
  const supabaseRef = useRef<any>(null);
  const retryCountRef = useRef(0);

  const safeNumber = (val: any): number => {
    const n = Number(val);
    return isNaN(n) ? 0 : n;
  };

  const loadUserStats = async (userEmail: string) => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      
      console.log("[Dashboard] 📊 Loading stats for:", userEmail);
      
      const { data: reviews, error } = await supabase
        .from("reviews")
        .select("rating, helpful_count")
        .eq("user_email", userEmail);

      if (error) {
        console.error("[Dashboard] ❌ Error loading reviews:", error);
        return;
      }

      if (!Array.isArray(reviews)) {
        console.warn("[Dashboard] ⚠️ Reviews is not an array");
        return;
      }

      const totalReviews = reviews.length;
      const helpfulVotes = reviews.reduce(
        (sum, r) => sum + safeNumber(r.helpful_count || 0),
        0
      );
      const totalRating = reviews.reduce(
        (sum, r) => sum + safeNumber(r.rating),
        0
      );
      const avgRating = totalReviews > 0 ? totalRating / totalReviews : 0;

      setStats({
        totalReviews,
        helpfulVotes: Math.round(helpfulVotes),
        avgRating: parseFloat(avgRating.toFixed(1)),
      });
      
      console.log("[Dashboard] ✅ Stats loaded:", { totalReviews, helpfulVotes, avgRating });
    } catch (error) {
      console.error("[Dashboard] Error loading stats:", error);
    }
  };

  const handleLogout = async () => {
    try {
      if (!supabaseRef.current) return;
      const supabase = supabaseRef.current;
      
      console.log("[Dashboard] 🚪 Logging out...");
      await supabase.auth.signOut();
      router.replace("/");
    } catch (err) {
      console.error("[Dashboard] Logout failed:", err);
    }
  };

  // ✅ Fungsi untuk mendapatkan user dengan retry
  const getUserWithRetry = async (maxRetries = 3) => {
    if (!supabaseRef.current) return null;
    const supabase = supabaseRef.current;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`[Dashboard] 🔍 Attempt ${attempt}/${maxRetries} - Getting user...`);
        
        // Coba getUser() dulu
        const { data: userData, error: userError } = await supabase.auth.getUser();
        
        if (userData?.user) {
          console.log(`[Dashboard] ✅ User found via getUser():`, userData.user.email);
          return userData.user;
        }
        
        // Jika getUser() gagal, coba getSession()
        console.log(`[Dashboard] 🔄 getUser() failed, trying getSession()...`);
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionData?.session?.user) {
          console.log(`[Dashboard] ✅ User found via getSession():`, sessionData.session.user.email);
          return sessionData.session.user;
        }
        
        // Jika masih gagal, tunggu sebelum retry
        if (attempt < maxRetries) {
          console.log(`[Dashboard] ⏳ Waiting 500ms before retry...`);
          await new Promise(resolve => setTimeout(resolve, 500));
        }
        
      } catch (err: any) {
        console.error(`[Dashboard] ❌ Attempt ${attempt} failed:`, err.message);
        
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }
    }
    
    return null;
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      console.log("[Dashboard] SSR - skipping initialization");
      setLoading(false);
      return;
    }

    let isMounted = true;

    const initializeDashboard = async () => {
      try {
        console.log("[Dashboard] 🔍 Initializing dashboard...");
        console.log("[Dashboard] 🍪 Current cookies:", document.cookie);
        
        const supabase = createClient();
        supabaseRef.current = supabase;

        // ✅ Get user dengan retry
        const currentUser = await getUserWithRetry(3);

        if (!isMounted) return;

        if (!currentUser) {
          console.error("[Dashboard] ❌ No user found after 3 attempts");
          console.log("[Dashboard] 🔄 Redirecting to login...");
          
          setError("No user session found. Please login again.");
          
          setTimeout(() => {
            if (isMounted) {
              router.replace("/login?next=/dashboard");
            }
          }, 2000);
          
          setLoading(false);
          return;
        }

        console.log("[Dashboard] ✅ User authenticated:", currentUser.email);
        setUser(currentUser);

        // Load stats
        if (currentUser.email) {
          await loadUserStats(currentUser.email);
        }

        setLoading(false);
        console.log("[Dashboard] ✅ Dashboard initialized successfully");
        
      } catch (err: any) {
        console.error("[Dashboard] ❌ Initialization failed:", err);
        console.error("[Dashboard] Error details:", {
          message: err.message,
          name: err.name,
          stack: err.stack,
        });
        
        if (isMounted) {
          setError(err.message || "Failed to initialize dashboard");
          
          setTimeout(() => {
            if (isMounted) {
              router.replace("/login?next=/dashboard");
            }
          }, 2000);
          
          setLoading(false);
        }
      }
    };

    initializeDashboard();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-md p-6 text-center border-2 border-yellow-500">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold mb-2">Session Error</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <p className="text-sm text-muted-foreground mb-4">
            Redirecting to login page...
          </p>
          <Button onClick={() => router.replace("/login")} className="w-full">
            Go to Login Now
          </Button>
        </Card>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const displayName =
    user.user_metadata?.name ||
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "Riz.Net Customer";

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Hello, <strong>{displayName}</strong>! 👋
          </p>
        </div>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="gap-2 w-full sm:w-auto"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalReviews}</p>
              <p className="text-sm text-muted-foreground">Total Reviews</p>
            </div>
          </div>
        </Card>

        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.helpfulVotes}</p>
              <p className="text-sm text-muted-foreground">Helpful Votes</p>
            </div>
          </div>
        </Card>

        <Card className="glass-card p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.avgRating.toFixed(1)}</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/reviews" className="block">
            <Card className="glass-card p-6 hover:bg-accent cursor-pointer transition-colors">
              <div className="text-center">
                <h3 className="font-semibold mb-1">Write a Review</h3>
                <p className="text-sm text-muted-foreground">
                  Share your service experience
                </p>
              </div>
            </Card>
          </Link>

          <Link href="/tracking" className="block">
            <Card className="glass-card p-6 hover:bg-accent cursor-pointer transition-colors">
              <div className="text-center">
                <h3 className="font-semibold mb-1">Track Service</h3>
                <p className="text-sm text-muted-foreground">Check device status</p>
              </div>
            </Card>
          </Link>

          <Link href="/artikel" className="block">
            <Card className="glass-card p-6 hover:bg-accent cursor-pointer transition-colors">
              <div className="text-center">
                <h3 className="font-semibold mb-1">Read Articles</h3>
                <p className="text-sm text-muted-foreground">Technical tips from our team</p>
              </div>
            </Card>
          </Link>

          <Link href="/contact" className="block">
            <Card className="glass-card p-6 hover:bg-accent cursor-pointer transition-colors">
              <div className="text-center">
                <h3 className="font-semibold mb-1">Contact Us</h3>
                <p className="text-sm text-muted-foreground">24/7 via WhatsApp</p>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      {/* Account Info */}
      <Card className="glass-card p-6">
        <h2 className="text-xl font-semibold mb-4">Account Information</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Email:</span>
            <span className="font-medium break-all">{user.email || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">User ID:</span>
            <span className="font-mono text-xs">{user.id.substring(0, 8)}…</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Joined:</span>
            <span className="font-medium">
              {user.created_at
                ? new Date(user.created_at).toLocaleDateString("en-US")
                : "-"}
            </span>
          </div>
        </div>
      </Card>

      {/* Ads */}
      <div className="mt-8">
        <AdSlot adSlot="dashboard-bottom" format="auto" />
      </div>

      {/* Glass Effect Styles */}
      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius);
        }
        @supports not (backdrop-filter: blur(12px)) {
          .glass-card {
            background: rgba(30, 30, 30, 0.7);
          }
        }
      `}</style>
    </div>
  );
}