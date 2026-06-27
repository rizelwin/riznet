"use client";

import { Plus, UserPlus, FileText, MessageSquare, Wrench, Megaphone, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const actions = [
  { icon: UserPlus, label: "Add User", color: "from-blue-500 to-cyan-500", href: "/dashboard/users/create" },
  { icon: FileText, label: "New Article", color: "from-purple-500 to-pink-500", href: "/admin/articles/create" },
  { icon: Wrench, label: "New Service", color: "from-emerald-500 to-teal-500", href: "/dashboard/services/create" },
  { icon: MessageSquare, label: "Moderate", color: "from-amber-500 to-orange-500", href: "/dashboard/comments" },
  { icon: Megaphone, label: "Announce", color: "from-rose-500 to-red-500", href: "/dashboard/announcements" },
  { icon: Zap, label: "Quick Fix", color: "from-indigo-500 to-blue-500", href: "/dashboard/maintenance" },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
      {actions.map((action, i) => {
        const Icon = action.icon;
        return (
          <a
            key={i}
            href={action.href}
            className="group relative flex flex-col items-center gap-2 p-4 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 hover:border-blue-400/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className={cn("absolute inset-0 rounded-xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity", action.color)} />
            <div className={cn("relative p-2.5 rounded-xl bg-gradient-to-br shadow-lg", action.color)}>
              <Icon className="text-white" size={18} />
            </div>
            <span className="relative text-xs font-medium text-slate-700 dark:text-slate-300 text-center">
              {action.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
