//app/dashboard/workspace/_components/security/WorkspacePreferences.tsx
"use client";

import { useState, useEffect } from "react";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { PageHeader } from "@/app/dashboard/_components/layout/PageHeader";
import { Loader2 } from "lucide-react";

interface WorkspacePreferencesProps {
  workspaceId: string;
}

export default function WorkspacePreferences({ workspaceId }: WorkspacePreferencesProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, [workspaceId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title=""
        description="Manage "
      />
      <GlassCard>
        <div className="p-6 text-center text-slate-500">
          Component: WorkspacePreferences
        </div>
      </GlassCard>
    </div>
  );
}