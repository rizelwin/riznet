"use client";

import { Wrench, Clock, User, MapPin, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface Service {
  id: string;
  customer: string;
  device: string;
  issue: string;
  technician: string;
  location: string;
  status: "pending" | "in-progress" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "urgent";
  startedAt: string;
  eta: string;
}

const mockServices: Service[] = [
  { id: "SRV-001", customer: "Ahmad Rizki", device: "MacBook Pro M1", issue: "Overheating & Slow", technician: "Rizel W.", location: "Jakarta Pusat", status: "in-progress", priority: "high", startedAt: "10:30", eta: "12:30" },
  { id: "SRV-002", customer: "Siti Nurhaliza", device: "iPhone 14 Pro", issue: "LCD Broken", technician: "Budi S.", location: "Depok", status: "pending", priority: "medium", startedAt: "11:15", eta: "14:00" },
  { id: "SRV-003", customer: "Budi Santoso", device: "PC Gaming RTX 4070", issue: "BSOD Critical Process", technician: "Rizel W.", location: "Jakarta Selatan", status: "in-progress", priority: "urgent", startedAt: "09:00", eta: "11:00" },
  { id: "SRV-004", customer: "Dewi Lestari", device: "Samsung S23 Ultra", issue: "Water Damage", technician: "Andi P.", location: "Jakarta Barat", status: "in-progress", priority: "high", startedAt: "08:45", eta: "13:00" },
];

export function ActiveServices({ services = mockServices }: { services?: Service[] }) {
  const statusConfig = {
    "pending": { label: "Pending", color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
    "in-progress": { label: "In Progress", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20" },
    "completed": { label: "Completed", color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
    "cancelled": { label: "Cancelled", color: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" },
  };

  const priorityConfig = {
    "low": { color: "bg-slate-500", label: "Low" },
    "medium": { color: "bg-blue-500", label: "Medium" },
    "high": { color: "bg-orange-500", label: "High" },
    "urgent": { color: "bg-red-500 animate-pulse", label: "Urgent" },
  };

  return (
    <div className="space-y-2">
      {services.map((service) => {
        const status = statusConfig[service.status];
        const priority = priorityConfig[service.priority];
        return (
          <div
            key={service.id}
            className="group p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:border-blue-400/30 transition-all"
          >
            <div className="flex items-start gap-3">
              <div className={cn("w-1 h-12 rounded-full flex-shrink-0", priority.color)} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-mono text-slate-500">{service.id}</span>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {service.device}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("px-2 py-0.5 text-[10px] font-semibold rounded-full border", status.color)}>
                      {status.label}
                    </span>
                    <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 transition-all">
                      <MoreVertical size={14} className="text-slate-400" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 truncate">
                  {service.issue}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <User size={11} />
                    {service.customer}
                  </div>
                  <div className="flex items-center gap-1">
                    <Wrench size={11} />
                    {service.technician}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={11} />
                    {service.location}
                  </div>
                  <div className="flex items-center gap-1 ml-auto">
                    <Clock size={11} />
                    ETA: {service.eta}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
