"use client";

import { GlassCard } from "../../_components/cards/GlassCard";
import { Shield, Server, Database, Globe, CheckCircle, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function MaintenanceClient() {
  const systems = [
    { name: "Web Server", status: "operational", uptime: "99.99%" },
    { name: "Database", status: "operational", uptime: "99.98%" },
    { name: "API Gateway", status: "operational", uptime: "99.95%" },
    { name: "CDN", status: "operational", uptime: "100%" },
    { name: "Email Service", status: "degraded", uptime: "98.50%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50" />
            <Shield className="relative text-blue-500" size={32} />
          </div>
          System Maintenance
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Monitor system health and performance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-green-500" size={24} />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">System Status</h3>
          </div>
          <div className="space-y-3">
            {systems.map((system, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    system.status === "operational" ? "bg-green-500" : "bg-amber-500"
                  )} />
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{system.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Uptime</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{system.uptime}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-amber-500" size={24} />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Scheduled Maintenance</h3>
          </div>
          <div className="text-center py-8">
            <p className="text-sm text-slate-500">No scheduled maintenance</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
