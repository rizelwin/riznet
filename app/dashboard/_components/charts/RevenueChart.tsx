"use client";

import { cn } from "@/lib/utils";

interface Segment {
  label: string;
  value: number;
  color: string;
}

const defaultSegments: Segment[] = [
  { label: "Smartphone", value: 45, color: "#3b82f6" },
  { label: "Laptop", value: 30, color: "#8b5cf6" },
  { label: "PC", value: 15, color: "#ec4899" },
  { label: "Data Recovery", value: 10, color: "#10b981" },
];

export function RevenueChart({ segments = defaultSegments }: { segments?: Segment[] }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let cumulative = 0;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      {/* Donut Chart */}
      <div className="relative w-48 h-48 flex-shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r={radius} fill="none" stroke="currentColor" strokeWidth="16" className="text-slate-200/50 dark:text-white/5" />
          {segments.map((segment, i) => {
            const segmentLength = (segment.value / total) * circumference;
            const offset = (cumulative / total) * circumference;
            cumulative += segment.value;
            return (
              <circle
                key={i}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="16"
                strokeDasharray={`${segmentLength} ${circumference}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                className="transition-all duration-500 hover:opacity-80"
                style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{total}%</p>
          <p className="text-xs text-slate-500">Total</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-2 w-full">
        {segments.map((segment, i) => (
          <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{segment.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(segment.value / total) * 100}%`, backgroundColor: segment.color }} />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white w-10 text-right">{segment.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
