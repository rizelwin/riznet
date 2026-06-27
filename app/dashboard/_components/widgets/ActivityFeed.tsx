"use client";

import { UserPlus, Star, MessageSquare, Wrench, Shield, Tag, Settings, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";


interface Activity {
  id: string;
  user_id?: string;
  action: string;
  target_type?: string;
  target_id?: string;
  details?: any;
  created_at: string;
  profiles?: {
    name?: string;
    email?: string;
  } | null;
}

interface ActivityFeedProps {
  activities?: Activity[];
}


function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getActionIcon(action: string): LucideIcon {
  if (action.includes("user")) return UserPlus;
  if (action.includes("review")) return Star;
  if (action.includes("comment")) return MessageSquare;
  if (action.includes("service")) return Wrench;
  if (action.includes("security") || action.includes("auth")) return Shield;
  if (action.includes("promo")) return Tag;
  if (action.includes("settings")) return Settings;
  return Activity;
}

function getActionColor(action: string): string {
  if (action.includes("user")) return "from-blue-500 to-cyan-500";
  if (action.includes("review")) return "from-amber-500 to-orange-500";
  if (action.includes("comment")) return "from-purple-500 to-pink-500";
  if (action.includes("service")) return "from-emerald-500 to-teal-500";
  if (action.includes("security") || action.includes("auth")) return "from-red-500 to-rose-500";
  if (action.includes("promo")) return "from-indigo-500 to-blue-500";
  if (action.includes("settings")) return "from-slate-500 to-slate-600";
  return "from-blue-500 to-purple-500";
}

function formatAction(action: string): string {
  return action
    .split("_")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

import { Activity } from "lucide-react";

export function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  const displayActivities = activities.length > 0 ? activities : [];

  if (displayActivities.length === 0) {
    return (
      <div className="text-center py-8">
        <Activity className="mx-auto text-slate-400 dark:text-slate-600 mb-3" size={32} />
        <p className="text-sm text-slate-500 dark:text-slate-400">No recent activity</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent" />
      
      <div className="space-y-3">
        {displayActivities.map((activity) => {
          const Icon = getActionIcon(activity.action);
          const colorClass = getActionColor(activity.action);
          const userName = activity.profiles?.name || activity.profiles?.email || "System";
          
          return (
            <div key={activity.id} className="relative flex items-start gap-3 pl-1">
              <div className={cn("relative z-10 p-1.5 rounded-lg bg-gradient-to-br shadow-lg ring-4 ring-white dark:ring-slate-900", colorClass)}>
                <Icon className="text-white" size={12} aria-hidden="true" />
              </div>
              <div className="flex-1 pt-0.5 min-w-0">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">{userName}</span>{" "}
                  {formatAction(activity.action)}
                  {activity.target_type && (
                    <span className="font-medium text-blue-500"> {activity.target_type}</span>
                  )}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {formatTimeAgo(activity.created_at)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}