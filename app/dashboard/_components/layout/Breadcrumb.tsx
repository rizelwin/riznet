// app/dashboard/_components/layout/Breadcrumb.tsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronRight,
  Home,
  LayoutDashboard,
  Users,
  Star,
  MessageSquare,
  Wrench,
  BarChart3,
  Activity,
  Bell,
  Megaphone,
  MessageCircle,
  Database,
  Tag,
  Shield,
  Settings,
  Package,
  ShoppingCart,
  CreditCard,
  DollarSign,
  FileText,
  HelpCircle,
  Copy,
  RefreshCw,
  Check,
  Crown,
  TrendingUp,
  Calendar,
  AlertTriangle,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect, useMemo, useCallback } from "react";
import { toast } from "sonner";

// ============================================
// TYPES
// ============================================

interface BreadcrumbItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
  isCurrent?: boolean;
}

interface RouteConfig {
  label: string;
  icon?: LucideIcon;
  description?: string;
  category?: string;
}


const ROUTE_CONFIG: Record<string, RouteConfig> = {
  // Overview
  dashboard: {
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Halaman utama",
    category: "Overview",
  },
  analytics: {
    label: "Analytics",
    icon: BarChart3,
    description: "Statistik dan performa",
    category: "Overview",
  },
  activity: {
    label: "Activity Log",
    icon: Activity,
    description: "Riwayat aktivitas",
    category: "Overview",
  },

  subscriptions: {
    label: "My Subscriptions",
    icon: Package,
    description: "Langganan aktif",
    category: "My Account",
  },
  orders: {
    label: "My Orders",
    icon: ShoppingCart,
    description: "Riwayat pesanan",
    category: "My Account",
  },
  billing: {
    label: "Billing",
    icon: CreditCard,
    description: "Invoice & pembayaran",
    category: "My Account",
  },
  tracking: {
    label: "My Services",
    icon: Wrench,
    description: "Lacak servis",
    category: "My Account",
  },

  admin: {
    label: "Admin Panel",
    icon: Shield,
    description: "Panel administrasi",
    category: "Admin",
  },
  users: {
    label: "Users",
    icon: Users,
    description: "Kelola pengguna",
    category: "Admin",
  },
  reviews: {
    label: "Reviews",
    icon: Star,
    description: "Moderasi ulasan",
    category: "Admin",
  },
  comments: {
    label: "Comments",
    icon: MessageSquare,
    description: "Moderasi komentar",
    category: "Admin",
  },
  services: {
    label: "Services",
    icon: Wrench,
    description: "Kelola servis",
    category: "Admin",
  },
  notifications: {
    label: "Notifications",
    icon: Bell,
    description: "Kelola notifikasi",
    category: "Admin",
  },
  announcements: {
    label: "Announcements",
    icon: Megaphone,
    description: "Pengumuman",
    category: "Admin",
  },
  feedback: {
    label: "Feedback",
    icon: MessageCircle,
    description: "Feedback pengguna",
    category: "Admin",
  },
  database: {
    label: "Database",
    icon: Database,
    description: "Monitoring database",
    category: "System",
  },
  promos: {
    label: "Promos",
    icon: Tag,
    description: "Kelola promo",
    category: "Admin",
  },
  maintenance: {
    label: "Maintenance",
    icon: AlertTriangle,
    description: "Mode maintenance",
    category: "System",
  },
  settings: {
    label: "Settings",
    icon: Settings,
    description: "Pengaturan",
    category: "Account",
  },

  revenue: {
    label: "Revenue",
    icon: DollarSign,
    description: "Laporan keuangan",
    category: "Commerce",
  },

  help: {
    label: "Help",
    icon: HelpCircle,
    description: "Bantuan & FAQ",
    category: "Support",
  },

  cart: {
    label: "Shopping Cart",
    icon: ShoppingCart,
    description: "Keranjang belanja",
    category: "Shopping",
  },
  security: {
    label: "Security",
    icon: Shield,
    description: "Keamanan akun",
    category: "Account",
  },
  sessions: {
    label: "Sessions",
    icon: Activity,
    description: "Sesi aktif",
    category: "Account",
  },
  profile: {
    label: "Profile",
    icon: Users,
    description: "Profil pengguna",
    category: "Account",
  },
};

function formatSegmentLabel(segment: string): string {
  // Check if it's a UUID or ID (contains only alphanumeric and hyphens)
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(segment)) {
    return "Detail";
  }

  if (/^\d+$/.test(segment)) {
    return `#${segment}`;
  }

  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function Breadcrumb() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const breadcrumbs = useMemo((): BreadcrumbItem[] => {
    if (!pathname) return [];

    const segments = pathname.split("/").filter(Boolean);
    const filteredSegments = segments.filter(
      (segment) => !segment.startsWith("(") && !segment.endsWith(")")
    );

    const items: BreadcrumbItem[] = [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Halaman utama",
      },
    ];

    filteredSegments.slice(1).forEach((segment, index) => {
      const href = "/" + filteredSegments.slice(0, index + 2).join("/");
      const config = ROUTE_CONFIG[segment];

      const label = config?.label || formatSegmentLabel(segment);
      const icon = config?.icon;
      const description = config?.description;
      const isLast = index === filteredSegments.length - 2;

      items.push({
        label,
        href,
        icon,
        description,
        isCurrent: isLast,
      });
    });

    return items;
  }, [pathname]);

  const currentPage = breadcrumbs[breadcrumbs.length - 1];

  const handleCopyLink = useCallback(async () => {
    try {
      const url = `${window.location.origin}${pathname}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link disalin", {
        description: "URL halaman telah disalin ke clipboard",
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("[Breadcrumb] Copy failed:", error);
      toast.error("Gagal menyalin link");
    }
  }, [pathname]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    router.refresh();
    toast.success("Halaman di-refresh", {
      duration: 1500,
    });
    setTimeout(() => setRefreshing(false), 1000);
  }, [router]);


  if (!mounted || breadcrumbs.length === 0) return null;

  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-6">
        <nav
          className="flex items-center gap-1.5 text-sm flex-wrap"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="flex items-center gap-1.5 text-slate-500 hover:text-[#00d4aa] dark:text-slate-400 dark:hover:text-[#00d4aa] transition-colors group"
            aria-label="Home"
          >
            <Home
              size={14}
              className="group-hover:scale-110 transition-transform"
            />
            <span className="hidden sm:inline font-medium">Home</span>
          </Link>

          {breadcrumbs.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === breadcrumbs.length - 1;

            return (
              <div
                key={item.href}
                className="flex items-center gap-1.5 min-w-0"
              >
                <ChevronRight
                  size={14}
                  className="text-slate-400 dark:text-slate-600 flex-shrink-0"
                  aria-hidden="true"
                />

                {isLast ? (
                  <div className="flex items-center gap-1.5 min-w-0">
                    {Icon && (
                      <Icon
                        size={14}
                        className="text-[#00d4aa] flex-shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="font-semibold text-slate-900 dark:text-white truncate"
                      aria-current="page"
                      title={item.description || item.label}
                    >
                      {item.label}
                    </span>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1.5 text-slate-500 hover:text-[#00d4aa] dark:text-slate-400 dark:hover:text-[#00d4aa] transition-colors group min-w-0"
                    title={item.description || item.label}
                  >
                    {Icon && (
                      <Icon
                        size={14}
                        className="flex-shrink-0 group-hover:scale-110 transition-transform"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate max-w-[120px] sm:max-w-[200px]">
                      {item.label}
                    </span>
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={handleCopyLink}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
            aria-label="Copy page link"
            title="Copy page link"
          >
            {copied ? (
              <Check
                size={16}
                className="text-green-500 group-hover:scale-110 transition-transform"
              />
            ) : (
              <Copy
                size={16}
                className="text-slate-500 dark:text-slate-400 group-hover:text-[#00d4aa] group-hover:scale-110 transition-all"
              />
            )}
          </button>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group disabled:opacity-50"
            aria-label="Refresh page"
            title="Refresh page"
          >
            <RefreshCw
              size={16}
              className={cn(
                "text-slate-500 dark:text-slate-400 group-hover:text-[#00d4aa] group-hover:scale-110 transition-all",
                refreshing && "animate-spin"
              )}
            />
          </button>
        </div>
      </div>

      {currentPage?.description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 -mt-4">
          {currentPage.description}
        </p>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://riznetofficial.com/",
              },
              ...breadcrumbs.map((item, index) => ({
                "@type": "ListItem",
                position: index + 2,
                name: item.label,
                item: `https://riznetofficial.com${item.href}`,
              })),
            ],
          }),
        }}
      />
    </>
  );
}