"use client";

import { GlassCard } from "../../_components/cards/GlassCard";
import { Database, Server, HardDrive, Activity, RefreshCw, Download } from "lucide-react";

export function DatabaseClient() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50"/>
            <Database className="relative text-blue-500" size={32}/>
          </div>
          Database Management
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Monitor and manage your database
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
              <Server className="text-white" size={24}/>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Status</p>
              <p className="text-lg font-bold text-green-500">Online</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
              <HardDrive className="text-white" size={24}/>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Storage</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">2.4 GB</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
              <Activity className="text-white" size={24}/>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Uptime</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">99.9%</p>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Database Operations</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="flex items-center gap-3 p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors">
            <RefreshCw size={20} className="text-blue-500"/>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Backup Database</p>
              <p className="text-xs text-slate-500">Create a full backup</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors">
            <Download size={20} className="text-green-500"/>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Export Data</p>
              <p className="text-xs text-slate-500">Download as CSV</p>
            </div>
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
