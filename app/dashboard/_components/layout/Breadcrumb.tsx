"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  analytics: "Analytics",
  activity: "Activity Log",
  users: "Users",
  reviews: "Reviews",
  comments: "Comments",
  services: "Services",
  notifications: "Notifications",
  announcements: "Announcements",
  feedback: "Feedback",
  database: "Database",
  promos: "Promos",
  maintenance: "Maintenance",
  settings: "Settings",
};

export function Breadcrumb() {
  const pathname = usePathname();

  const breadcrumbs = (() => {
    if (!pathname) return [];
    
    const segments = pathname.split("/").filter(Boolean);
    const filteredSegments = segments.filter(segment => !segment.startsWith("(") && !segment.endsWith(")"));
    
    const items = [{ label: "Dashboard", href: "/dashboard" }];

    filteredSegments.slice(1).forEach((segment, index) => {
      const href = "/" + filteredSegments.slice(0, index + 2).join("/");
      
      const label = routeLabels[segment] || 
        segment
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      
      items.push({ label, href });
    });

    return items;
  })();

  if (breadcrumbs.length === 0) return null;

  return (
    <>
      <nav 
        className="flex items-center gap-1.5 text-sm mb-6" 
        aria-label="Breadcrumb"
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          aria-label="Home"
        >
          <Home size={14} />
          <span className="hidden sm:inline">Home</span>
        </Link>
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <div key={item.href} className="flex items-center gap-1.5">
              <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />
              {isLast ? (
                <span 
                  className="font-semibold text-slate-900 dark:text-white"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}
      </nav>

      {/* Schema.org BreadcrumbList for SEO */}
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