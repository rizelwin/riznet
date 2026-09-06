//app/dashboard/(admin)/settings/_components/SessionsSettings.tsx
"use client";

import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { Loader2 } from "lucide-react";

interface SessionsSettingsProps {
  user: any;
  profile: any;
  workspace?: any;
}

export function SessionsSettings({ user, profile, workspace }: SessionsSettingsProps) {
  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white"></h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Manage your </p>
        </div>
        <div className="p-6">
          <div className="text-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Component under construction</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">This feature is being implemented</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}