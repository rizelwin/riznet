//app/dashboard/admin/settings/AdminSettingsClient.tsx
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { PageHeader } from "../../_components/layout/PageHeader";
import { GlassCard } from "../../_components/cards/GlassCard";
import { cn } from "@/lib/utils";
import { commentActions } from "@/lib/api/comments";
import { reviewActions } from "@/lib/api/reviews";
import { toggleReviewsSettingAction } from '@/lib/actions/reviews';
import {
  Building2, Users, Globe2, Palette,
  Shield, ShieldCheck, ShieldAlert, Fingerprint, Lock, KeyRound,
  Server, ToggleLeft, Wrench, Database, HardDrive,
  Activity, LineChart, Bell, FileWarning,
  Key, Plug, Webhook,
  CreditCard, Receipt, BarChart3,
  FileCheck, Scale, FileText, MessageSquareOff, MessageCircle, Star,
  Search, Check, Loader2, Settings2 as SettingsIcon,
  Download, Upload, RefreshCw, Trash2, Plus, Filter
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import type { UserProfile } from "@/types/profile";

import { WorkspaceSettings } from "./_components/admin/WorkspaceSettings";
import { TeamManagement } from "./_components/admin/TeamManagement";
import { DomainManagement } from "./_components/admin/DomainManagement";
import { BrandingSettings } from "./_components/admin/BrandingSettings";
import { RolePermissions } from "./_components/admin/RolePermissions";
import { SSOConfiguration } from "./_components/admin/SSOConfiguration";
import { IPWhitelist } from "./_components/admin/IPWhitelist";
import { SystemConfig } from "./_components/admin/SystemConfig";
import { FeatureFlags } from "./_components/admin/FeatureFlags";
import { MaintenanceMode } from "./_components/admin/MaintenanceMode";
import { BackupRecovery } from "./_components/admin/BackupRecovery";
import { PerformanceMonitoring } from "./_components/admin/PerformanceMonitoring";
import { AuditLogs } from "./_components/admin/AuditLogs";
import { AlertConfigurations } from "./_components/admin/AlertConfigurations";
import { ApiKeysManagement } from "./_components/admin/ApiKeysManagement";
import { WebhookManagement } from "./_components/admin/WebhookManagement";
import { ConnectedApps } from "./_components/admin/ConnectedApps";
import { BillingManagement } from "./_components/admin/BillingManagement";
import { InvoiceHistory } from "./_components/admin/InvoiceHistory";
import { UsageAnalytics } from "./_components/admin/UsageAnalytics";
import { DataRetention } from "./_components/admin/DataRetention";
import { ComplianceReports } from "./_components/admin/ComplianceReports";
import { EmailTemplates } from "./_components/admin/EmailTemplates";

type AdminSettingsTab = 
  | "workspace" | "team" | "domains" | "branding"
  | "roles" | "sso" | "ip-whitelist"
  | "system" | "features" | "maintenance" | "backup"
  | "comments" | "reviews"
  | "performance" | "audit" | "alerts"
  | "api" | "webhooks" | "integrations"
  | "billing" | "invoices" | "usage"
  | "retention" | "compliance" | "templates";

interface AdminSettingsClientProps {
  user: User | null;
  profile: UserProfile | null;
  workspace?: any;
  isAdmin?: boolean;
  isSuperAdmin?: boolean;
}

export function AdminSettingsClient({ 
  user, 
  profile, 
  workspace,
  isAdmin = false,
  isSuperAdmin = false 
}: AdminSettingsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<AdminSettingsTab>("workspace");
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [isCommentsEnabled, setIsCommentsEnabled] = useState(true);
  const [isUpdatingComments, setIsUpdatingComments] = useState(false);


  const [isReviewsEnabled, setIsReviewsEnabled] = useState(true);
  const [isUpdatingReviews, setIsUpdatingReviews] = useState(false);

  useEffect(() => {
    const tab = searchParams.get("tab") as AdminSettingsTab;
    if (tab) setActiveTab(tab);
    setMounted(true);
  }, [searchParams]);

  useEffect(() => {
    if (activeTab === "comments") loadCommentSettings();
    if (activeTab === "reviews") loadReviewSettings();
  }, [activeTab]);

  const loadCommentSettings = async () => {
    try {
      const enabled = await commentActions.isCommentsEnabled();
      setIsCommentsEnabled(enabled);
    } catch (error) {
      console.error("Failed to load comment settings:", error);
    }
  };

  const handleToggleComments = async (checked: boolean) => {
    setIsUpdatingComments(true);
    try {
      const result = await commentActions.updateCommentsEnabled(checked);
      if (result.success) {
        setIsCommentsEnabled(checked);
        toast.success(
          checked ? "Komentar Diaktifkan" : "Komentar Dinonaktifkan",
          { description: checked ? "Pengguna sekarang dapat mengirim komentar." : "Fitur komentar telah dimatikan." }
        );
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast.error("Gagal mengubah pengaturan", { description: error.message });
      setIsCommentsEnabled(!checked);
    } finally {
      setIsUpdatingComments(false);
    }
  };

  const loadReviewSettings = async () => {
    try {
      const enabled = await reviewActions.isReviewsEnabled();
      setIsReviewsEnabled(enabled);
    } catch (error) {
      console.error("Failed to load review settings:", error);
    }
  };

  const handleToggleReviews = async (checked: boolean) => {
  setIsUpdatingReviews(true);
  try {
    const result = await toggleReviewsSettingAction(checked);
    if (result.success) {
      setIsReviewsEnabled(checked);
      toast.success(
        checked ? "Review Diaktifkan" : "Review Dinonaktifkan",
        { description: checked ? "Pengguna sekarang dapat memberikan review." : "Fitur review telah dimatikan." }
      );
    } else {
      throw new Error(result.message);
    }
  } catch (error: any) {
    toast.error("Gagal mengubah pengaturan", { description: error.message });
    setIsReviewsEnabled(!checked); // Revert jika gagal
  } finally {
    setIsUpdatingReviews(false);
  }
};


  const tabs = useMemo(() => [
    { id: "workspace" as AdminSettingsTab, label: "Workspace", icon: Building2, category: "Organization", description: "Organization profile & settings", badge: null, requiresSuperAdmin: false },
    { id: "team" as AdminSettingsTab, label: "Team Members", icon: Users, category: "Organization", description: "Manage team & roles", badge: null, requiresSuperAdmin: false },
    { id: "domains" as AdminSettingsTab, label: "Domains", icon: Globe2, category: "Organization", description: "Custom domains & DNS", badge: "NEW", requiresSuperAdmin: true },
    { id: "branding" as AdminSettingsTab, label: "Branding", icon: Palette, category: "Organization", description: "Logo, colors & white-label", badge: null, requiresSuperAdmin: true },
    
    { id: "roles" as AdminSettingsTab, label: "Role Permissions", icon: ShieldCheck, category: "Security & Access", description: "RBAC & permission matrix", badge: null, requiresSuperAdmin: true },
    { id: "sso" as AdminSettingsTab, label: "SSO / SAML", icon: Fingerprint, category: "Security & Access", description: "Single Sign-On configuration", badge: "PRO", requiresSuperAdmin: true },
    { id: "ip-whitelist" as AdminSettingsTab, label: "IP Whitelist", icon: Lock, category: "Security & Access", description: "Restrict access by IP", badge: null, requiresSuperAdmin: true },
    
    { id: "system" as AdminSettingsTab, label: "System Config", icon: Server, category: "System", description: "Global system settings", badge: null, requiresSuperAdmin: true },
    { id: "features" as AdminSettingsTab, label: "Feature Flags", icon: ToggleLeft, category: "System", description: "Toggle features on/off", badge: "NEW", requiresSuperAdmin: true },
    { id: "maintenance" as AdminSettingsTab, label: "Maintenance Mode", icon: Wrench, category: "System", description: "Schedule maintenance windows", badge: null, requiresSuperAdmin: true },
    { id: "backup" as AdminSettingsTab, label: "Backup & Recovery", icon: HardDrive, category: "System", description: "Automated backups", badge: null, requiresSuperAdmin: true },
    { id: "comments" as AdminSettingsTab, label: "Comment Settings", icon: MessageCircle, category: "System", description: "Enable/disable site comments", badge: null, requiresSuperAdmin: false },
    { id: "reviews" as AdminSettingsTab, label: "Review Settings", icon: Star, category: "System", description: "Enable/disable product reviews", badge: null, requiresSuperAdmin: false },
    
    { id: "performance" as AdminSettingsTab, label: "Performance", icon: LineChart, category: "Monitoring", description: "System health & metrics", badge: null, requiresSuperAdmin: false },
    { id: "audit" as AdminSettingsTab, label: "Audit Logs", icon: Activity, category: "Monitoring", description: "Activity history & tracking", badge: null, requiresSuperAdmin: false },
    { id: "alerts" as AdminSettingsTab, label: "Alert Rules", icon: Bell, category: "Monitoring", description: "Configure alert conditions", badge: null, requiresSuperAdmin: true },
    
    { id: "api" as AdminSettingsTab, label: "API Keys", icon: Key, category: "Integrations", description: "Manage API access tokens", badge: null, requiresSuperAdmin: false },
    { id: "webhooks" as AdminSettingsTab, label: "Webhooks", icon: Webhook, category: "Integrations", description: "Event notifications", badge: "NEW", requiresSuperAdmin: true },
    { id: "integrations" as AdminSettingsTab, label: "Connected Apps", icon: Plug, category: "Integrations", description: "Third-party integrations", badge: null, requiresSuperAdmin: false },
    
    { id: "billing" as AdminSettingsTab, label: "Subscription", icon: CreditCard, category: "Billing", description: "Plan & payment methods", badge: null, requiresSuperAdmin: true },
    { id: "invoices" as AdminSettingsTab, label: "Invoices", icon: Receipt, category: "Billing", description: "Billing history", badge: null, requiresSuperAdmin: false },
    { id: "usage" as AdminSettingsTab, label: "Usage Analytics", icon: BarChart3, category: "Billing", description: "Resource consumption", badge: null, requiresSuperAdmin: false },
    
    { id: "retention" as AdminSettingsTab, label: "Data Retention", icon: Database, category: "Compliance", description: "Data lifecycle policies", badge: null, requiresSuperAdmin: true },
    { id: "compliance" as AdminSettingsTab, label: "Compliance", icon: Scale, category: "Compliance", description: "GDPR, SOC 2 reports", badge: null, requiresSuperAdmin: true },
    { id: "templates" as AdminSettingsTab, label: "Email Templates", icon: FileText, category: "Compliance", description: "Notification templates", badge: "NEW", requiresSuperAdmin: false },
  ], []);

  const visibleTabs = useMemo(() => {
    return tabs.filter(tab => !tab.requiresSuperAdmin || isSuperAdmin);
  }, [tabs, isSuperAdmin]);

  const filteredTabs = useMemo(() => {
    if (!searchQuery.trim()) return visibleTabs;
    const query = searchQuery.toLowerCase();
    return visibleTabs.filter(tab => 
      tab.label.toLowerCase().includes(query) ||
      tab.description.toLowerCase().includes(query) ||
      tab.category.toLowerCase().includes(query)
    );
  }, [visibleTabs, searchQuery]);

  const groupedTabs = useMemo(() => {
    return filteredTabs.reduce((acc, tab) => {
      if (!acc[tab.category]) acc[tab.category] = [];
      acc[tab.category].push(tab);
      return acc;
    }, {} as Record<string, typeof visibleTabs>);
  }, [filteredTabs]);

  const handleTabChange = useCallback((tab: AdminSettingsTab) => {
    setActiveTab(tab);
    router.push(`/dashboard/admin/settings?tab=${tab}`, { scroll: false });
  }, [router]);

  const userName = useMemo(() => {
    if (!user) return "Admin";
    return (
      profile?.full_name ||
      (user.user_metadata?.full_name as string) ||
      (user.user_metadata?.name as string) ||
      user.email?.split('@')[0] ||
      "Admin"
    );
  }, [user, profile]);

  const userEmail = profile?.email || user?.email || "";
  const userAvatar = profile?.avatar_url || (user?.user_metadata?.avatar_url as string) || null;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "A";
  const userRole = profile?.role || (isSuperAdmin ? "super_admin" : "admin");

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Settings"
        description="Manage workspace, security, system configuration, and compliance"
        icon={<SettingsIcon className="text-blue-500" size={24}/>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 space-y-4">
            <GlassCard className="overflow-hidden">
              <div className="p-4 border-b border-slate-200/50 dark:border-slate-800/50 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-lg overflow-hidden ring-2 ring-blue-500/30">
                      {userAvatar ? (
                        <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
                      ) : (
                        userInitial
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-950" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{userName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{userEmail}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 capitalize">
                        <Shield className="w-2.5 h-2.5 mr-1" />
                        {userRole}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search admin settings..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
              </div>

              <nav className="p-2 max-h-[600px] overflow-y-auto">
                {Object.entries(groupedTabs).map(([category, items]) => (
                  <div key={category} className="mb-4 last:mb-0">
                    <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {category}
                    </p>
                    <div className="space-y-0.5">
                      {items.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={cn(
                              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm",
                              isActive
                                ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-500/20 font-medium"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                            )}
                          >
                            <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-blue-500" : "text-slate-400")} />
                            <div className="flex-1 text-left min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-medium truncate">{tab.label}</p>
                                {tab.badge && (
                                  <span className={cn(
                                    "px-1.5 py-0.5 text-[9px] font-bold rounded",
                                    tab.badge === "NEW" ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300" :
                                    tab.badge === "PRO" ? "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300" :
                                    "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                                  )}>
                                    {tab.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-500 dark:text-slate-500 mt-0.5 truncate">{tab.description}</p>
                            </div>
                            {isActive && <Check className="w-3 h-3 text-blue-500 flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            </GlassCard>

            <GlassCard>
              <div className="p-4 space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Quick Actions</p>
                {isSuperAdmin && (
                  <button 
                    onClick={() => handleTabChange("maintenance")}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                  >
                    <Wrench className="w-4 h-4 text-orange-500" />
                    <span>Maintenance Mode</span>
                  </button>
                )}
                <button 
                  onClick={() => handleTabChange("backup")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <HardDrive className="w-4 h-4 text-blue-500" />
                  <span>Create Backup</span>
                </button>
                {isSuperAdmin && (
                  <button 
                    onClick={() => handleTabChange("features")}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                  >
                    <ToggleLeft className="w-4 h-4 text-green-500" />
                    <span>Feature Flags</span>
                  </button>
                )}
                <button 
                  onClick={() => handleTabChange("comments")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-indigo-500" />
                  <span>Comment Settings</span>
                </button>
                <button 
                  onClick={() => handleTabChange("reviews")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <Star className="w-4 h-4 text-amber-500" />
                  <span>Review Settings</span>
                </button>
                <button 
                  onClick={() => handleTabChange("audit")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4 text-purple-500" />
                  <span>Export Audit Logs</span>
                </button>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="lg:col-span-9">
          <div key={activeTab} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {activeTab === "workspace" && <WorkspaceSettings user={user} profile={profile} workspace={workspace} />}
            {activeTab === "team" && <TeamManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "domains" && isSuperAdmin && <DomainManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "branding" && isSuperAdmin && <BrandingSettings user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "roles" && isSuperAdmin && <RolePermissions user={user} profile={profile} workspace={workspace} />}
            {activeTab === "sso" && isSuperAdmin && <SSOConfiguration user={user} profile={profile} workspace={workspace} />}
            {activeTab === "ip-whitelist" && isSuperAdmin && <IPWhitelist user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "system" && isSuperAdmin && <SystemConfig user={user} profile={profile} workspace={workspace} />}
            {activeTab === "features" && isSuperAdmin && <FeatureFlags user={user} profile={profile} workspace={workspace} />}
            {activeTab === "maintenance" && isSuperAdmin && <MaintenanceMode user={user} profile={profile} workspace={workspace} />}
            {activeTab === "backup" && isSuperAdmin && <BackupRecovery user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "comments" && (
              <GlassCard>
                <div className="p-6 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <MessageCircle className="w-5 h-5 text-indigo-500" />
                        Pengaturan Komentar Global
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Aktifkan atau nonaktifkan fitur komentar di seluruh website secara real-time.
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium border",
                        isCommentsEnabled 
                          ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20"
                          : "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20"
                      )}>
                        {isCommentsEnabled ? "Aktif" : "Nonaktif"}
                      </span>
                      
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={isCommentsEnabled}
                          onChange={(e) => handleToggleComments(e.target.checked)}
                          disabled={isUpdatingComments}
                          className="sr-only peer"
                        />
                        <div className={cn(
                          "w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600",
                          isCommentsEnabled ? "peer-checked:bg-blue-600" : "",
                          isUpdatingComments ? "opacity-50 cursor-not-allowed" : ""
                        )}></div>
                      </label>
                    </div>
                  </div>

                  {!isCommentsEnabled && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-3">
                      <MessageSquareOff className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                      <div className="text-sm text-yellow-800 dark:text-yellow-200">
                        <p className="font-medium mb-1">Komentar Saat Ini Dinonaktifkan</p>
                        <p className="opacity-90">Pengunjung tidak akan melihat form komentar maupun daftar komentar yang sudah ada hingga Anda mengaktifkannya kembali.</p>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Informasi Tambahan</h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Perubahan berlaku secara instan tanpa perlu deploy ulang
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Komentar yang sudah ada tetap tersimpan di database
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        Admin tetap bisa mengelola komentar melalui dashboard
                      </li>
                    </ul>
                  </div>
                </div>
              </GlassCard>
            )}

           {activeTab === "reviews" && (
  <GlassCard>
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            Pengaturan Review Global
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Aktifkan atau nonaktifkan fitur review produk/layanan di seluruh website secara real-time.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={cn(
            "px-3 py-1 rounded-full text-xs font-medium border",
            isReviewsEnabled
              ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400"
              : "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400"
          )}>
            {isReviewsEnabled ? "Aktif" : "Nonaktif"}
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={isReviewsEnabled}
              onChange={(e) => handleToggleReviews(e.target.checked)}
              disabled={isUpdatingReviews}
              className="sr-only peer"
            />
            <div className={cn(
              "w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 dark:peer-focus:ring-amber-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600",
              isReviewsEnabled ? "peer-checked:bg-amber-600" : "",
              isUpdatingReviews ? "opacity-50 cursor-not-allowed" : ""
            )}></div>
          </label>
        </div>
      </div>
    </div>
  </GlassCard>
)}
            
            {activeTab === "performance" && <PerformanceMonitoring user={user} profile={profile} workspace={workspace} />}
            {activeTab === "audit" && <AuditLogs user={user} profile={profile} workspace={workspace} />}
            {activeTab === "alerts" && isSuperAdmin && <AlertConfigurations user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "api" && <ApiKeysManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "webhooks" && isSuperAdmin && <WebhookManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "integrations" && <ConnectedApps user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "billing" && isSuperAdmin && <BillingManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "invoices" && <InvoiceHistory user={user} profile={profile} workspace={workspace} />}
            {activeTab === "usage" && <UsageAnalytics user={user} profile={profile} workspace={workspace} />}
            
            {activeTab === "retention" && isSuperAdmin && <DataRetention user={user} profile={profile} workspace={workspace} />}
            {activeTab === "compliance" && isSuperAdmin && <ComplianceReports user={user} profile={profile} workspace={workspace} />}
            {activeTab === "templates" && <EmailTemplates user={user} profile={profile} workspace={workspace} />}
          </div>
        </div>
      </div>
    </div>
  );
}