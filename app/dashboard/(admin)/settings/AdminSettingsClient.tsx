"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { PageHeader } from "../../_components/layout/PageHeader";
import { GlassCard } from "../../_components/cards/GlassCard";
import { cn } from "@/lib/utils";
import {
  // Organization
  Building2, Users, Globe2, Palette,
  // Security & Access
  Shield, ShieldCheck, ShieldAlert, Fingerprint, Lock, KeyRound,
  // System
  Server, ToggleLeft, Wrench, Database, HardDrive,
  // Monitoring
  Activity, LineChart, Bell, FileWarning,
  // Integrations
  Key, Plug, Webhook,
  // Billing
  CreditCard, Receipt, BarChart3,
  // Compliance
  FileCheck, Scale, FileText,
  // UI - ✅ PERBAIKAN: Settings2 (bukan Settings)
  Search, Check, Loader2, Settings2 as SettingsIcon,
  // Actions
  Download, Upload, RefreshCw, Trash2, Plus, Filter
} from "lucide-react";

// Import admin-specific components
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
  // Organization
  | "workspace" | "team" | "domains" | "branding"
  // Security & Access
  | "roles" | "sso" | "ip-whitelist"
  // System
  | "system" | "features" | "maintenance" | "backup"
  // Monitoring
  | "performance" | "audit" | "alerts"
  // Integrations
  | "api" | "webhooks" | "integrations"
  // Billing
  | "billing" | "invoices" | "usage"
  // Compliance
  | "retention" | "compliance" | "templates";

interface AdminSettingsClientProps {
  user: any;
  profile: any;
  workspace?: any;
}

export function AdminSettingsClient({ user, profile, workspace }: AdminSettingsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<AdminSettingsTab>("workspace");
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const tab = searchParams.get("tab") as AdminSettingsTab;
    if (tab) setActiveTab(tab);
    setMounted(true);
  }, [searchParams]);

  const tabs = useMemo(() => [
    // Organization
    { id: "workspace" as AdminSettingsTab, label: "Workspace", icon: Building2, category: "Organization", description: "Organization profile & settings", badge: null },
    { id: "team" as AdminSettingsTab, label: "Team Members", icon: Users, category: "Organization", description: "Manage team & roles", badge: null },
    { id: "domains" as AdminSettingsTab, label: "Domains", icon: Globe2, category: "Organization", description: "Custom domains & DNS", badge: "NEW" },
    { id: "branding" as AdminSettingsTab, label: "Branding", icon: Palette, category: "Organization", description: "Logo, colors & white-label", badge: null },
    
    // Security & Access
    { id: "roles" as AdminSettingsTab, label: "Role Permissions", icon: ShieldCheck, category: "Security & Access", description: "RBAC & permission matrix", badge: null },
    { id: "sso" as AdminSettingsTab, label: "SSO / SAML", icon: Fingerprint, category: "Security & Access", description: "Single Sign-On configuration", badge: "PRO" },
    { id: "ip-whitelist" as AdminSettingsTab, label: "IP Whitelist", icon: Lock, category: "Security & Access", description: "Restrict access by IP", badge: null },
    
    // System
    { id: "system" as AdminSettingsTab, label: "System Config", icon: Server, category: "System", description: "Global system settings", badge: null },
    { id: "features" as AdminSettingsTab, label: "Feature Flags", icon: ToggleLeft, category: "System", description: "Toggle features on/off", badge: "NEW" },
    { id: "maintenance" as AdminSettingsTab, label: "Maintenance Mode", icon: Wrench, category: "System", description: "Schedule maintenance windows", badge: null },
    { id: "backup" as AdminSettingsTab, label: "Backup & Recovery", icon: HardDrive, category: "System", description: "Automated backups", badge: null },
    
    // Monitoring
    { id: "performance" as AdminSettingsTab, label: "Performance", icon: LineChart, category: "Monitoring", description: "System health & metrics", badge: null },
    { id: "audit" as AdminSettingsTab, label: "Audit Logs", icon: Activity, category: "Monitoring", description: "Activity history & tracking", badge: null },
    { id: "alerts" as AdminSettingsTab, label: "Alert Rules", icon: Bell, category: "Monitoring", description: "Configure alert conditions", badge: null },
    
    // Integrations
    { id: "api" as AdminSettingsTab, label: "API Keys", icon: Key, category: "Integrations", description: "Manage API access tokens", badge: null },
    { id: "webhooks" as AdminSettingsTab, label: "Webhooks", icon: Webhook, category: "Integrations", description: "Event notifications", badge: "NEW" },
    { id: "integrations" as AdminSettingsTab, label: "Connected Apps", icon: Plug, category: "Integrations", description: "Third-party integrations", badge: null },
    
    // Billing
    { id: "billing" as AdminSettingsTab, label: "Subscription", icon: CreditCard, category: "Billing", description: "Plan & payment methods", badge: null },
    { id: "invoices" as AdminSettingsTab, label: "Invoices", icon: Receipt, category: "Billing", description: "Billing history", badge: null },
    { id: "usage" as AdminSettingsTab, label: "Usage Analytics", icon: BarChart3, category: "Billing", description: "Resource consumption", badge: null },
    
    // Compliance
    { id: "retention" as AdminSettingsTab, label: "Data Retention", icon: Database, category: "Compliance", description: "Data lifecycle policies", badge: null },
    { id: "compliance" as AdminSettingsTab, label: "Compliance", icon: Scale, category: "Compliance", description: "GDPR, SOC 2 reports", badge: null },
    { id: "templates" as AdminSettingsTab, label: "Email Templates", icon: FileText, category: "Compliance", description: "Notification templates", badge: "NEW" },
  ], []);

  const filteredTabs = useMemo(() => {
    if (!searchQuery.trim()) return tabs;
    const query = searchQuery.toLowerCase();
    return tabs.filter(tab => 
      tab.label.toLowerCase().includes(query) ||
      tab.description.toLowerCase().includes(query) ||
      tab.category.toLowerCase().includes(query)
    );
  }, [tabs, searchQuery]);

  const groupedTabs = useMemo(() => {
    return filteredTabs.reduce((acc, tab) => {
      if (!acc[tab.category]) acc[tab.category] = [];
      acc[tab.category].push(tab);
      return acc;
    }, {} as Record<string, typeof tabs>);
  }, [filteredTabs]);

  const handleTabChange = useCallback((tab: AdminSettingsTab) => {
    setActiveTab(tab);
    router.push(`/dashboard/settings?tab=${tab}`, { scroll: false });
  }, [router]);

  const userName = profile?.full_name || profile?.name || user?.email?.split('@')[0] || "Admin";
  const userEmail = profile?.email || user?.email || "";
  const userAvatar = profile?.avatar_url;
  const userInitial = userName?.charAt(0)?.toUpperCase() || "A";
  const userRole = profile?.role || "admin";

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
        {/* Sidebar */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 space-y-4">
            {/* Admin Info Card */}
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

              {/* Search */}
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

              {/* Navigation */}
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

            {/* Quick Actions */}
            <GlassCard>
              <div className="p-4 space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Quick Actions</p>
                <button 
                  onClick={() => handleTabChange("maintenance")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <Wrench className="w-4 h-4 text-orange-500" />
                  <span>Maintenance Mode</span>
                </button>
                <button 
                  onClick={() => handleTabChange("backup")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <HardDrive className="w-4 h-4 text-blue-500" />
                  <span>Create Backup</span>
                </button>
                <button 
                  onClick={() => handleTabChange("features")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-colors"
                >
                  <ToggleLeft className="w-4 h-4 text-green-500" />
                  <span>Feature Flags</span>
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

        {/* Content */}
        <div className="lg:col-span-9">
          <div key={activeTab} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Organization */}
            {activeTab === "workspace" && <WorkspaceSettings user={user} profile={profile} workspace={workspace} />}
            {activeTab === "team" && <TeamManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "domains" && <DomainManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "branding" && <BrandingSettings user={user} profile={profile} workspace={workspace} />}
            
            {/* Security & Access */}
            {activeTab === "roles" && <RolePermissions user={user} profile={profile} workspace={workspace} />}
            {activeTab === "sso" && <SSOConfiguration user={user} profile={profile} workspace={workspace} />}
            {activeTab === "ip-whitelist" && <IPWhitelist user={user} profile={profile} workspace={workspace} />}
            
            {/* System */}
            {activeTab === "system" && <SystemConfig user={user} profile={profile} workspace={workspace} />}
            {activeTab === "features" && <FeatureFlags user={user} profile={profile} workspace={workspace} />}
            {activeTab === "maintenance" && <MaintenanceMode user={user} profile={profile} workspace={workspace} />}
            {activeTab === "backup" && <BackupRecovery user={user} profile={profile} workspace={workspace} />}
            
            {/* Monitoring */}
            {activeTab === "performance" && <PerformanceMonitoring user={user} profile={profile} workspace={workspace} />}
            {activeTab === "audit" && <AuditLogs user={user} profile={profile} workspace={workspace} />}
            {activeTab === "alerts" && <AlertConfigurations user={user} profile={profile} workspace={workspace} />}
            
            {/* Integrations */}
            {activeTab === "api" && <ApiKeysManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "webhooks" && <WebhookManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "integrations" && <ConnectedApps user={user} profile={profile} workspace={workspace} />}
            
            {/* Billing */}
            {activeTab === "billing" && <BillingManagement user={user} profile={profile} workspace={workspace} />}
            {activeTab === "invoices" && <InvoiceHistory user={user} profile={profile} workspace={workspace} />}
            {activeTab === "usage" && <UsageAnalytics user={user} profile={profile} workspace={workspace} />}
            
            {/* Compliance */}
            {activeTab === "retention" && <DataRetention user={user} profile={profile} workspace={workspace} />}
            {activeTab === "compliance" && <ComplianceReports user={user} profile={profile} workspace={workspace} />}
            {activeTab === "templates" && <EmailTemplates user={user} profile={profile} workspace={workspace} />}
          </div>
        </div>
      </div>
    </div>
  );
}