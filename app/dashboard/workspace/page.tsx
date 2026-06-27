"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PageHeader } from "@/app/dashboard/_components/layout/PageHeader";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import {
  Building2,
  Users,
  CreditCard,
  Settings,
  Plug,
  Shield,
  FileText,
  Bell,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import OrganizationProfile from "./_components/organization/OrganizationProfile";
import TeamManagement from "./_components/team/TeamManagement";
import BillingSubscription from "./_components/billing/BillingSubscription";
import WorkspacePreferences from "./_components/security/WorkspacePreferences";
import ConnectedApps from "./_components/integrations/ConnectedApps";
import AuditLogs from "./_components/audit/AuditLogs";
import SessionManagement from "./_components/security/SessionManagement";
import AlertConfigurations from "./_components/alerts/AlertConfigurations";

type WorkspaceTab =
  | "overview"
  | "team"
  | "billing"
  | "preferences"
  | "integrations"
  | "audit"
  | "sessions"
  | "alerts";

interface WorkspaceSettingsProps {
  workspaceId: string;
}

export default function WorkspaceSettings({ workspaceId }: WorkspaceSettingsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const tab = searchParams.get("tab") as WorkspaceTab;
    if (tab && isValidTab(tab)) {
      setActiveTab(tab);
    }
    setIsLoading(false);
  }, [searchParams]);

  const isValidTab = (tab: string): tab is WorkspaceTab => {
    return [
      "overview",
      "team",
      "billing",
      "preferences",
      "integrations",
      "audit",
      "sessions",
      "alerts",
    ].includes(tab);
  };

  const handleTabChange = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    router.push(`/dashboard/workspace?tab=${tab}`, { scroll: false });
  };

  const tabs = [
    { id: "overview" as WorkspaceTab, label: "Organization", icon: Building2 },
    { id: "team" as WorkspaceTab, label: "Team Members", icon: Users },
    { id: "billing" as WorkspaceTab, label: "Billing", icon: CreditCard },
    { id: "preferences" as WorkspaceTab, label: "Preferences", icon: Settings },
    { id: "integrations" as WorkspaceTab, label: "Integrations", icon: Plug },
    { id: "audit" as WorkspaceTab, label: "Audit Logs", icon: FileText },
    { id: "sessions" as WorkspaceTab, label: "Sessions", icon: Shield },
    { id: "alerts" as WorkspaceTab, label: "Alerts", icon: Bell },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workspace Settings"
        description="Manage your organization, team, billing, and security settings"
        icon={<Building2 className="text-blue-500" size={24} />}
      />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-64 flex-shrink-0">
          <GlassCard className="sticky top-24">
            <nav className="space-y-1 p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium",
                      isActive
                        ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-500/20"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    <Icon className={cn("w-4 h-4", isActive ? "text-blue-500" : "text-slate-400")} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </GlassCard>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "overview" && <OrganizationProfile workspaceId={workspaceId} />}
          {activeTab === "team" && <TeamManagement workspaceId={workspaceId} />}
          {activeTab === "billing" && <BillingSubscription workspaceId={workspaceId} />}
          {activeTab === "preferences" && <WorkspacePreferences workspaceId={workspaceId} />}
          {activeTab === "integrations" && <ConnectedApps workspaceId={workspaceId} />}
          {activeTab === "audit" && <AuditLogs workspaceId={workspaceId} />}
          {activeTab === "sessions" && <SessionManagement workspaceId={workspaceId} />}
          {activeTab === "alerts" && <AlertConfigurations workspaceId={workspaceId} />}
        </div>
      </div>
    </div>
  );
}