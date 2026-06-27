// Workspace API Client
// Enterprise-grade API integration with error handling & caching

import { createClient } from "@/lib/supabase/client";
import {
  Workspace,
  TeamMember,
  Invitation,
  Subscription,
  ConnectedApp,
  AuditLog,
  Session,
  AlertConfiguration,
  WorkspaceSettings,
  UsageMetrics,
} from "../_types/workspace";

const supabase = createClient();

// ============================================================================
// WORKSPACE MANAGEMENT
// ============================================================================

export async function getWorkspace(workspaceId: string): Promise<Workspace | null> {
  const { data, error } = await supabase
    .from("workspaces")
    .select("*")
    .eq("id", workspaceId)
    .single();

  if (error) throw error;
  return data;
}

export async function updateWorkspace(
  workspaceId: string,
  updates: Partial<Workspace>
): Promise<Workspace> {
  const { data, error } = await supabase
    .from("workspaces")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", workspaceId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateWorkspaceSettings(
  workspaceId: string,
  settings: Partial<WorkspaceSettings>
): Promise<WorkspaceSettings> {
  const { data, error } = await supabase
    .from("workspaces")
    .update({ settings, updated_at: new Date().toISOString() })
    .eq("id", workspaceId)
    .select("settings")
    .single();

  if (error) throw error;
  return data.settings;
}

// ============================================================================
// TEAM MEMBERS
// ============================================================================

export async function getTeamMembers(workspaceId: string): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from("team_members")
    .select("*, user:users(email, name, avatar_url)")
    .eq("workspace_id", workspaceId)
    .order("joined_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function inviteTeamMember(
  workspaceId: string,
  email: string,
  role: string,
  invitedBy: string
): Promise<Invitation> {
  const { data, error } = await supabase
    .from("invitations")
    .insert({
      workspace_id: workspaceId,
      email,
      role,
      invited_by: invitedBy,
      invited_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;
  
  // Send invitation email
  await fetch("/api/invitations/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ invitationId: data.id }),
  });

  return data;
}

export async function updateMemberRole(
  workspaceId: string,
  memberId: string,
  newRole: string
): Promise<void> {
  const { error } = await supabase
    .from("team_members")
    .update({ role: newRole })
    .eq("id", memberId)
    .eq("workspace_id", workspaceId);

  if (error) throw error;
}

export async function removeTeamMember(
  workspaceId: string,
  memberId: string
): Promise<void> {
  const { error } = await supabase
    .from("team_members")
    .delete()
    .eq("id", memberId)
    .eq("workspace_id", workspaceId);

  if (error) throw error;
}

// ============================================================================
// SUBSCRIPTION & BILLING
// ============================================================================

export async function getSubscription(workspaceId: string): Promise<Subscription | null> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("workspace_id", workspaceId)
    .eq("status", "active")
    .single();

  if (error && error.code !== "PGRST116") throw error;
  return data;
}

export async function updateSubscription(
  workspaceId: string,
  updates: Partial<Subscription>
): Promise<Subscription> {
  const { data, error } = await supabase
    .from("subscriptions")
    .update(updates)
    .eq("workspace_id", workspaceId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function createCheckoutSession(
  workspaceId: string,
  tier: string,
  seats: number
): Promise<{ url: string }> {
  const response = await fetch("/api/billing/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workspaceId, tier, seats }),
  });

  if (!response.ok) throw new Error("Failed to create checkout session");
  return response.json();
}

export async function createPortalSession(workspaceId: string): Promise<{ url: string }> {
  const response = await fetch("/api/billing/portal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workspaceId }),
  });

  if (!response.ok) throw new Error("Failed to create portal session");
  return response.json();
}

// ============================================================================
// CONNECTED APPS & INTEGRATIONS
// ============================================================================

export async function getConnectedApps(workspaceId: string): Promise<ConnectedApp[]> {
  const { data, error } = await supabase
    .from("connected_apps")
    .select("*")
    .eq("workspace_id", workspaceId)
    .order("connected_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function connectApp(
  workspaceId: string,
  provider: string,
  scopes: string[]
): Promise<ConnectedApp> {
  const response = await fetch(`/api/integrations/${provider}/connect`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workspaceId, scopes }),
  });

  if (!response.ok) throw new Error("Failed to connect app");
  return response.json();
}

export async function disconnectApp(
  workspaceId: string,
  appId: string
): Promise<void> {
  const { error } = await supabase
    .from("connected_apps")
    .delete()
    .eq("id", appId)
    .eq("workspace_id", workspaceId);

  if (error) throw error;
}

// ============================================================================
// AUDIT LOGS
// ============================================================================

export async function getAuditLogs(
  workspaceId: string,
  options?: {
    limit?: number;
    offset?: number;
    action?: string;
    userId?: string;
    startDate?: string;
    endDate?: string;
  }
): Promise<{ logs: AuditLog[]; total: number }> {
  let query = supabase
    .from("audit_logs")
    .select("*", { count: "exact" })
    .eq("workspace_id", workspaceId);

  if (options?.action) query = query.eq("action", options.action);
  if (options?.userId) query = query.eq("actor_id", options.userId);
  if (options?.startDate) query = query.gte("created_at", options.startDate);
  if (options?.endDate) query = query.lte("created_at", options.endDate);

  query = query.order("created_at", { ascending: false });
  query = query.range(options?.offset || 0, (options?.limit || 50) - 1);

  const { data, error, count } = await query;

  if (error) throw error;
  return { logs: data, total: count || 0 };
}

export async function exportAuditLogs(
  workspaceId: string,
  format: "csv" | "json",
  startDate: string,
  endDate: string
): Promise<Blob> {
  const response = await fetch("/api/audit/export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workspaceId, format, startDate, endDate }),
  });

  if (!response.ok) throw new Error("Failed to export audit logs");
  return await response.blob();
}

// ============================================================================
// SESSION MANAGEMENT
// ============================================================================

export async function getActiveSessions(workspaceId: string): Promise<Session[]> {
  const { data, error } = await supabase
    .from("sessions")
    .select("*")
    .eq("workspace_id", workspaceId)
    .eq("is_current", false)
    .order("last_active_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function revokeSession(sessionId: string): Promise<void> {
  const { error } = await supabase
    .from("sessions")
    .delete()
    .eq("id", sessionId);

  if (error) throw error;
}

export async function revokeAllSessions(
  workspaceId: string,
  excludeCurrent = true
): Promise<void> {
  let query = supabase
    .from("sessions")
    .delete()
    .eq("workspace_id", workspaceId);

  if (excludeCurrent) {
    query = query.neq("is_current", true);
  }

  const { error } = await query;
  if (error) throw error;
}

// ============================================================================
// ALERT CONFIGURATIONS
// ============================================================================

export async function getAlertConfigurations(
  workspaceId: string
): Promise<AlertConfiguration[]> {
  const { data, error } = await supabase
    .from("alert_configurations")
    .select("*")
    .eq("workspace_id", workspaceId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function createAlertConfiguration(
  workspaceId: string,
  config: Omit<AlertConfiguration, "id" | "created_at" | "updated_at">
): Promise<AlertConfiguration> {
  const { data, error } = await supabase
    .from("alert_configurations")
    .insert({
      ...config,
      workspace_id: workspaceId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateAlertConfiguration(
  configId: string,
  updates: Partial<AlertConfiguration>
): Promise<AlertConfiguration> {
  const { data, error } = await supabase
    .from("alert_configurations")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", configId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteAlertConfiguration(configId: string): Promise<void> {
  const { error } = await supabase
    .from("alert_configurations")
    .delete()
    .eq("id", configId);

  if (error) throw error;
}

// ============================================================================
// USAGE METRICS
// ============================================================================

export async function getUsageMetrics(
  workspaceId: string,
  period: "current" | "last" | "custom",
  startDate?: string,
  endDate?: string
): Promise<UsageMetrics> {
  const response = await fetch("/api/usage/metrics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ workspaceId, period, startDate, endDate }),
  });

  if (!response.ok) throw new Error("Failed to fetch usage metrics");
  return response.json();
}