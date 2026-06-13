"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  Shield,
  Users,
  Star,
  MessageSquare,
  Activity,
  Database,
  Settings,
  Clock,
  Laptop,
  FileText,
  LogOut,
  AlertCircle,
} from "lucide-react";
import styles from "../admin.module.css";

// Type definitions
interface StatCard {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
  type: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<StatCard[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>("");

  // ✅ Cek apakah user adalah admin
  const checkAdminAccess = async () => {
    try {
      const supabase = createClient();
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        console.error("❌ No user found, redirecting to login...");
        router.replace("/login?next=/admin/dashboard");
        return false;
      }

      const userEmail = user.email?.toLowerCase();
      const userRole = user.user_metadata?.role?.toLowerCase();
      const adminEmails = ["rizelwinhaner@gmail.com"];

      const hasAccess = adminEmails.includes(userEmail || "") || userRole === "admin";

      if (!hasAccess) {
        console.warn("⚠️ Unauthorized admin access attempt:", userEmail);
        setError("Unauthorized: You do not have admin privileges");
        setTimeout(() => router.replace("/"), 2000);
        return false;
      }

      setIsAdmin(true);
      setAdminEmail(user.email || "");
      console.log("✅ Admin access granted:", userEmail);
      return true;
    } catch (err: any) {
      console.error("❌ Admin check failed:", err);
      setError(err.message || "Failed to verify admin access");
      return false;
    }
  };

  // ✅ Load real stats dari Supabase
  const loadStats = async () => {
    try {
      const supabase = createClient();

      console.log("📊 Loading admin stats...");

      // Fetch semua data secara parallel
      const [servicesRes, reviewsRes, usersRes, commentsRes] = await Promise.all([
        supabase.from("services").select("id, status", { count: "exact", head: false }),
        supabase.from("reviews").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("comments").select("id", { count: "exact", head: true }),
      ]);

      const servicesCount = servicesRes.count || 0;
      const activeServices = servicesRes.data?.filter((s: any) => s.status === "active").length || 0;
      const reviewsCount = reviewsRes.count || 0;
      const usersCount = usersRes.count || 0;

      setStats([
        {
          label: "Perangkat Diperbaiki",
          value: servicesCount.toLocaleString("id-ID"),
          icon: <Laptop className="h-5 w-5" />,
          color: "text-cyan-400",
        },
        {
          label: "Layanan Aktif",
          value: activeServices.toLocaleString("id-ID"),
          icon: <Settings className="h-5 w-5" />,
          color: "text-emerald-400",
        },
        {
          label: "Ulasan Pelanggan",
          value: reviewsCount.toLocaleString("id-ID"),
          icon: <Star className="h-5 w-5" />,
          color: "text-yellow-400",
        },
        {
          label: "Pengguna Terdaftar",
          value: usersCount.toLocaleString("id-ID"),
          icon: <Users className="h-5 w-5" />,
          color: "text-purple-400",
        },
      ]);

      console.log("✅ Stats loaded:", { servicesCount, activeServices, reviewsCount, usersCount });
    } catch (err: any) {
      console.error("❌ Error loading stats:", err);
      // Fallback ke 0 jika error
      setStats([
        { label: "Perangkat Diperbaiki", value: "0", icon: <Laptop className="h-5 w-5" />, color: "text-cyan-400" },
        { label: "Layanan Aktif", value: "0", icon: <Settings className="h-5 w-5" />, color: "text-emerald-400" },
        { label: "Ulasan Pelanggan", value: "0", icon: <Star className="h-5 w-5" />, color: "text-yellow-400" },
        { label: "Pengguna Terdaftar", value: "0", icon: <Users className="h-5 w-5" />, color: "text-purple-400" },
      ]);
    }
  };

  // ✅ Load recent activities dari Supabase
  const loadActivities = async () => {
    try {
      const supabase = createClient();

      console.log("📋 Loading recent activities...");

      // Fetch recent reviews sebagai activity
      const { data: recentReviews, error } = await supabase
        .from("reviews")
        .select("user_name, created_at, rating")
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) {
        console.error("❌ Error loading activities:", error);
        return;
      }

      if (!recentReviews || recentReviews.length === 0) {
        console.log("⚠️ No activities found");
        setActivities([]);
        return;
      }

      // Format activities
      const formattedActivities: Activity[] = recentReviews.map((review, idx) => {
        const createdAt = new Date(review.created_at);
        const now = new Date();
        const diffMinutes = Math.floor((now.getTime() - createdAt.getTime()) / 60000);

        let timeAgo = "baru saja";
        if (diffMinutes < 1) timeAgo = "baru saja";
        else if (diffMinutes < 60) timeAgo = `${diffMinutes} menit lalu`;
        else if (diffMinutes < 1440) timeAgo = `${Math.floor(diffMinutes / 60)} jam lalu`;
        else timeAgo = `${Math.floor(diffMinutes / 1440)} hari lalu`;

        return {
          id: idx + 1,
          user: review.user_name || "Anonymous",
          action: `memberikan ulasan ${review.rating} bintang`,
          time: timeAgo,
          type: "review",
        };
      });

      setActivities(formattedActivities);
      console.log("✅ Activities loaded:", formattedActivities.length);
    } catch (err: any) {
      console.error("❌ Error loading activities:", err);
      setActivities([]);
    }
  };

  // ✅ Handle logout
  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.replace("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // ✅ Initialize dashboard
  useEffect(() => {
    let isMounted = true;

    const initializeDashboard = async () => {
      try {
        console.log("🔍 Initializing admin dashboard...");

        // 1. Cek admin access
        const hasAccess = await checkAdminAccess();
        if (!hasAccess || !isMounted) return;

        // 2. Load data
        await Promise.all([loadStats(), loadActivities()]);

        if (isMounted) {
          setLoading(false);
        }
      } catch (err: any) {
        console.error("❌ Dashboard initialization failed:", err);
        if (isMounted) {
          setError(err.message || "Failed to initialize dashboard");
          setLoading(false);
        }
      }
    };

    initializeDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  const getIconByType = (type: string) => {
    switch (type) {
      case "service":
        return <Settings className="h-4 w-4 text-emerald-400" />;
      case "review":
        return <Star className="h-4 w-4 text-yellow-400" />;
      case "payment":
        return <Database className="h-4 w-4 text-cyan-400" />;
      default:
        return <Activity className="h-4 w-4 text-gray-400" />;
    }
  };

  // ✅ Loading state
  if (loading) {
    return (
      <div className={styles.pageContent}>
        <div className="flex flex-col items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
          <p className="text-gray-400">Memuat dashboard administrator...</p>
        </div>
      </div>
    );
  }

  // ✅ Error state
  if (error) {
    return (
      <div className={styles.pageContent}>
        <div className="flex flex-col items-center justify-center h-64">
          <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Akses Ditolak</h2>
          <p className="text-gray-400 text-center max-w-md">{error}</p>
          <button
            onClick={() => router.replace("/")}
            className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  // ✅ Jika bukan admin, jangan render
  if (!isAdmin) {
    return null;
  }

  return (
    <div className={styles.pageContent}>
      {/* Header dengan Logout */}
      <div className={styles.pageHeader}>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
              <Shield className="h-6 w-6 text-indigo-400" />
            </div>
            <div>
              <h1 className={styles.pageTitle}>Dashboard Administrator</h1>
              <p className="mt-1 text-sm text-gray-400">
                Selamat datang, <strong className="text-white">{adminEmail}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Statistik Utama */}
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`${styles.glassCard} ${styles.animatedSection}`}
            style={{ "--animation-delay": `${index * 0.1}s` } as React.CSSProperties}
          >
            <div className={`mb-2 flex items-center gap-2 ${stat.color}`}>
              {stat.icon}
              <span className="text-sm font-medium">{stat.label}</span>
            </div>
            <div className={styles.cardValue}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Aktivitas Terbaru */}
      <div
        className={`${styles.section} ${styles.animatedSection}`}
        style={{ "--animation-delay": "0.4s" } as React.CSSProperties}
      >
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-gray-400" />
          <h2 className={styles.sectionTitle}>Aktivitas Terbaru</h2>
        </div>
        <div className={styles.tableContainer}>
          {activities.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Belum ada aktivitas terbaru</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800/50">
                  <th className="pb-3 text-left text-sm font-medium text-gray-400">
                    Pengguna
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-400">
                    Aksi
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-400">
                    Waktu
                  </th>
                </tr>
              </thead>
              <tbody>
                {activities.map((activity) => (
                  <tr
                    key={activity.id}
                    className="border-b border-gray-800/30 hover:bg-gray-800/20 transition-colors"
                  >
                    <td className="py-3 font-medium text-white">{activity.user}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        {getIconByType(activity.type)}
                        <span className="text-gray-300">{activity.action}</span>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-gray-500">{activity.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Aksi Cepat */}
      <div
        className={`${styles.section} ${styles.animatedSection}`}
        style={{ "--animation-delay": "0.6s" } as React.CSSProperties}
      >
        <div className="flex items-center gap-2 mb-4">
          <FileText className="h-5 w-5 text-gray-400" />
          <h2 className={styles.sectionTitle}>Aksi Cepat</h2>
        </div>
        <div className={styles.statsGrid}>
          {[
            {
              title: "Kelola Layanan",
              icon: <Settings className="h-5 w-5" />,
              href: "/admin/services",
            },
            {
              title: "Moderasi Komentar",
              icon: <MessageSquare className="h-5 w-5" />,
              href: "/admin/comments",
            },
            {
              title: "Lihat Ulasan",
              icon: <Star className="h-5 w-5" />,
              href: "/admin/reviews",
            },
            {
              title: "Manajemen Pengguna",
              icon: <Users className="h-5 w-5" />,
              href: "/admin/users",
            },
          ].map((action, idx) => (
            <Link
              key={action.title}
              href={action.href}
              className={`${styles.glassCard} group hover:scale-[1.02] transition-all duration-200`}
              style={{ "--animation-delay": `${0.6 + idx * 0.1}s` } as React.CSSProperties}
            >
              <div className="flex items-center gap-2">
                <div className="text-indigo-400">{action.icon}</div>
                <span className="font-medium text-white">{action.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="mt-12 pt-6 border-t border-gray-800/50 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Riz.Net Official — CV Rizelwinhaner Teknologi</p>
        <p className="mt-1">Teknisi Elektronika Bersertifikat ATEI • Jl. Melati No.10, Jakarta Pusat</p>
      </div>
    </div>
  );
}