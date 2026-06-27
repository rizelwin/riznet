"use client";

import { TrendingUp, TrendingDown, Users, Star, MessageSquare, Wrench, Eye, DollarSign, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo } from "react";


interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  gradient: string;
  sparkline?: number[];
}

interface StatData {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  gradient: string;
  sparkline?: number[];
}


function StatCard({ title, value, change, changeLabel = "vs last month", icon: Icon, gradient, sparkline }: StatCardProps) {
  const sparklineData = useMemo(() => {
    if (!sparkline || sparkline.length === 0) return null;
    
    const maxVal = Math.max(...sparkline);
    const minVal = Math.min(...sparkline);
    const range = maxVal - minVal || 1;
    
    return { maxVal, minVal, range };
  }, [sparkline]);

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 p-5 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1">
      <div className={cn(
        "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity",
        gradient
      )} />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={cn("p-2.5 rounded-xl bg-gradient-to-br shadow-lg", gradient)}>
            <Icon className="text-white" size={20} aria-hidden="true" />
          </div>
          {change !== undefined && (
            <div className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold",
              change > 0 
                ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20" 
                : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
            )}>
              {change > 0 ? <TrendingUp size={12} aria-hidden="true" /> : <TrendingDown size={12} aria-hidden="true" />}
              {Math.abs(change)}%
            </div>
          )}
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
            {title}
          </p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 font-mono">
            {value}
          </h3>
          {change !== undefined && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{changeLabel}</p>
          )}
        </div>

        {sparklineData && sparkline && (
          <div className="mt-4 h-10 flex items-end gap-1" aria-hidden="true">
            {sparkline.map((val, i) => {
              const height = ((val - sparklineData.minVal) / sparklineData.range) * 100;
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-500/40 to-blue-400/80 transition-all hover:from-blue-500/60 hover:to-blue-400"
                  style={{ height: `${Math.max(height, 10)}%` }}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function StatsCards() {
  const stats: StatData[] = useMemo(() => [
    {
      title: "Total Users",
      value: "1,234",
      change: 12.5,
      icon: Users,
      gradient: "from-blue-500 to-cyan-500",
      sparkline: [30, 45, 38, 52, 48, 65, 72, 68, 80, 85, 92, 98]
    },
    {
      title: "Total Reviews",
      value: "87",
      change: 8.2,
      icon: Star,
      gradient: "from-amber-500 to-orange-500",
      sparkline: [20, 25, 30, 28, 35, 42, 48, 52, 58, 65, 72, 87]
    },
    {
      title: "Comments",
      value: "456",
      change: -3.1,
      icon: MessageSquare,
      gradient: "from-purple-500 to-pink-500",
      sparkline: [80, 75, 82, 78, 72, 68, 65, 70, 62, 58, 55, 52]
    },
    {
      title: "Active Services",
      value: "23",
      change: 15.3,
      icon: Wrench,
      gradient: "from-emerald-500 to-teal-500",
      sparkline: [10, 12, 15, 14, 18, 20, 19, 22, 21, 23, 22, 23]
    },
    {
      title: "Page Views",
      value: "48.2K",
      change: 22.4,
      icon: Eye,
      gradient: "from-indigo-500 to-blue-500",
      sparkline: [20, 28, 35, 42, 38, 48, 55, 62, 58, 68, 75, 82]
    },
    {
      title: "Revenue",
      value: "Rp 24.5M",
      change: 18.7,
      icon: DollarSign,
      gradient: "from-rose-500 to-red-500",
      sparkline: [15, 22, 28, 35, 42, 38, 48, 55, 62, 68, 75, 82]
    }
  ], []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          gradient={stat.gradient}
          sparkline={stat.sparkline}
        />
      ))}
    </div>
  );
}
