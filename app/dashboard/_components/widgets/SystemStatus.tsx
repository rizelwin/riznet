"use client";

import { CheckCircle2, AlertCircle, XCircle, Server, Database, Wifi, Cpu, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SystemStatusType = "operational" | "degraded" | "down";

interface SystemItem {
  name: string;
  status: SystemStatusType;
  uptime: string;
  icon: LucideIcon;
}

interface StatusConfig {
  icon: LucideIcon;
  color: string;
  bg: string;
  label: string;
}


const systems: SystemItem[] = [
  { name: "Web Server", status: "operational", uptime: "99.99%", icon: Server },
  { name: "Database", status: "operational", uptime: "99.98%", icon: Database },
  { name: "API Gateway", status: "operational", uptime: "99.95%", icon: Wifi },
  { name: "AI Service", status: "degraded", uptime: "98.50%", icon: Cpu },
];

const statusConfig: Record<SystemStatusType, StatusConfig> = {
  operational: { 
    icon: CheckCircle2, 
    color: "text-green-500", 
    bg: "bg-green-500/10", 
    label: "Operational" 
  },
  degraded: { 
    icon: AlertCircle, 
    color: "text-amber-500", 
    bg: "bg-amber-500/10", 
    label: "Degraded" 
  },
  down: { 
    icon: XCircle, 
    color: "text-red-500", 
    bg: "bg-red-500/10", 
    label: "Down" 
  },
};


export function SystemStatus() {
  const allOperational = systems.every((s) => s.status === "operational");

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "flex items-center gap-2 p-3 rounded-xl border transition-colors",
          allOperational
            ? "bg-green-500/5 border-green-500/20"
            : "bg-amber-500/5 border-amber-500/20"
        )}
      >
        {allOperational ? (
          <CheckCircle2 size={18} className="text-green-500" aria-hidden="true"/>
        ) : (
          <AlertCircle size={18} className="text-amber-500" aria-hidden="true"/>
        )}
        <span className="text-sm font-semibold text-slate-900 dark:text-white">
          {allOperational ? "All Systems Operational" : "Some Systems Degraded"}
        </span>
      </div>


      <div className="space-y-2">
        {systems.map((system) => {
          const Icon = system.icon;
          const config = statusConfig[system.status];
          const StatusIcon = config.icon;

          return (
            <div
              key={system.name}
              className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon size={16} className={config.color} aria-hidden="true"/>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {system.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Uptime: {system.uptime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <StatusIcon size={14} className={config.color} aria-hidden="true"/>
                <span className={cn("text-xs font-medium", config.color)}>
                  {config.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}