"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User, Shield, Bell, Palette, CreditCard, Users, Key,
  Monitor, ShieldAlert, Home, LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  {
    category: "Account",
    items: [
      { id: "profile", label: "Profile", icon: User, href: "/account/profile" },
      { id: "security", label: "Security", icon: Shield, href: "/account/security" },
    ],
  },
  {
    category: "Preferences",
    items: [
      { id: "notifications", label: "Notifications", icon: Bell, href: "/account/notifications" },
      { id: "appearance", label: "Appearance", icon: Palette, href: "/account/appearance" },
    ],
  },
  {
    category: "Workspace",
    items: [
      { id: "billing", label: "Billing", icon: CreditCard, href: "/account/billing" },
      { id: "team", label: "Team", icon: Users, href: "/account/team" },
      { id: "api", label: "API & Integrations", icon: Key, href: "/account/api" },
    ],
  },
  {
    category: "Security",
    items: [
      { id: "sessions", label: "Active Sessions", icon: Monitor, href: "/account/sessions" },
      { id: "privacy", label: "Privacy & Data", icon: ShieldAlert, href: "/account/privacy" },
    ],
  },
];

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="lg:col-span-3">
      <div className="lg:sticky lg:top-24 space-y-6">
        <Button
          variant="outline"
          asChild
          className="w-full border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-300 transition-all"
        >
          <Link href="/dashboard">
            <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
          </Link>
        </Button>

        <nav className="space-y-6" aria-label="Account navigation">
          {menuItems.map((group) => (
            <div key={group.category}>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2 px-3">
                {group.category}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                        isActive
                          ? "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/30 shadow-sm"
                          : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200 border border-transparent"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-[#00d4aa]" : "text-zinc-500"}`} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}