"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, Download, Calendar } from "lucide-react";

interface DataPoint {
  label: string;
  value: number;
  secondary?: number;
}

interface EngagementChartProps {
  data?: DataPoint[];
}

const defaultData: DataPoint[] = [
  { label: "Mon", value: 420, secondary: 320 },
  { label: "Tue", value: 580, secondary: 410 },
  { label: "Wed", value: 650, secondary: 480 },
  { label: "Thu", value: 490, secondary: 380 },
  { label: "Fri", value: 780, secondary: 620 },
  { label: "Sat", value: 920, secondary: 750 },
  { label: "Sun", value: 850, secondary: 680 },
];

export function EngagementChart({ data = defaultData }: EngagementChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map(d => Math.max(d.value, d.secondary || 0)));

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-blue-600" />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Visitors</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-purple-600" />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Conversions</span>
          </div>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white/50 dark:bg-white/5 rounded-lg border border-slate-200/50 dark:border-white/10 hover:border-blue-400/50 transition-colors">
          <Download size={12} />
          Export
        </button>
      </div>

      <div className="relative h-64 flex items-end gap-2 sm:gap-4">
        {data.map((point, i) => {
          const primaryHeight = (point.value / maxValue) * 100;
          const secondaryHeight = ((point.secondary || 0) / maxValue) * 100;
          const isActive = activeIndex === i;

          return (
            <div
              key={i}
              className="flex-1 flex flex-col items-center gap-2 group cursor-pointer"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {isActive && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs whitespace-nowrap shadow-xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-150">
                  <div className="font-semibold">{point.label}</div>
                  <div className="text-blue-400">Visitors: {point.value}</div>
                  {point.secondary && <div className="text-purple-400">Conversions: {point.secondary}</div>}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-800 rotate-45 border-r border-b border-white/10" />
                </div>
              )}

              <div className="relative w-full flex items-end justify-center gap-1 h-full">
                <div
                  className={cn(
                    "flex-1 max-w-[18px] rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400 transition-all duration-300",
                    isActive && "from-blue-500 to-blue-300 shadow-lg shadow-blue-500/50"
                  )}
                  style={{ height: `${primaryHeight}%` }}
                />
                {point.secondary !== undefined && (
                  <div
                    className={cn(
                      "flex-1 max-w-[18px] rounded-t-lg bg-gradient-to-t from-purple-600 to-purple-400 transition-all duration-300",
                      isActive && "from-purple-500 to-purple-300 shadow-lg shadow-purple-500/50"
                    )}
                    style={{ height: `${secondaryHeight}%` }}
                  />
                )}
              </div>

              <span className={cn(
                "text-xs font-medium transition-colors",
                isActive ? "text-blue-500" : "text-slate-500 dark:text-slate-400"
              )}>
                {point.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200/50 dark:border-white/10 grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Total Visitors</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1">
            <TrendingUp size={14} className="text-green-500" />
            4,690
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Avg. Daily</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">670</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Peak Day</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">Saturday</p>
        </div>
      </div>
    </div>
  );
}
