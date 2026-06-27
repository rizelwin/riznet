// ============================================================================
// Enterprise Settings API Client
// Production-ready with error handling & type safety
// ============================================================================

import { createClient } from "@/lib/supabase/client";
import type { 
  UserProfile, Workspace, TeamMember, ApiKey, Session, 
  AuditLog, ConnectedApp, AlertConfig, Subscription 
} from "../_types/settings";

const supabase = createClient();

// ============================================================================
// PROFILE OPERATIONS
// ============================================================================

export async function updateProfile(userId: string, updates: Partial<UserProfile>) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function uploadAvatar(userId: string, file: File) {
  const fileExt = file.name.split('.').pop();
  const fileName = `${userId}/${Date.now()}.${fileExt}`;
  
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file, { upsert: true, cacheControl: '3600' });
  
  if (uploadError) throw uploadError;
  
  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(fileName);
  
  const { data, error } = await supabase
    .from('profiles')
    .update({ avatar_url: publicUrl })
    .eq('id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// ============================================================================
// WORKSPACE OPERATIONS
// ============================================================================

export async function getWorkspace(workspaceId: string): Promise<Workspace | null> {
  const { data, error } = await supabase
    .from('workspaces')
    .select('*')
    .eq('id', workspaceId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function updateWorkspace(workspaceId: string, updates: Partial<Workspace>) {
  const { data, error } = await supabase
    .from('workspaces')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', workspaceId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================================
// TEAM OPERATIONS
// ============================================================================

export async function getTeamMembers(workspaceId: string): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*, user:users(email, name, avatar_url)')
    .eq('workspace_id', workspaceId)
    .order('joined_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function inviteTeamMember(workspaceId: string, email: string, role: string, invitedBy: string) {
  const { data, error } = await supabase
    .from('team_invitations')
    .insert({
      workspace_id: workspaceId,
      email,
      role,
      invited_by: invitedBy,
      invited_at: new Date().toISOString(),
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'pending'
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateMemberRole(memberId: string, newRole: string) {
  const { error } = await supabase
    .from('team_members')
    .update({ role: newRole })
    .eq('id', memberId);
  if (error) throw error;
}

export async function removeTeamMember(memberId: string) {
  const { error } = await supabase
    .from('team_members')
    .delete()
    .eq('id', memberId);
  if (error) throw error;
}

// ============================================================================
// SESSION OPERATIONS
// ============================================================================

export async function getSessions(userId: string): Promise<Session[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('user_id', userId)
    .order('last_active', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function revokeSession(sessionId: string) {
  const { error } = await supabase
    .from('sessions')
    .delete()
    .eq('id', sessionId);
  if (error) throw error;
}

export async function revokeAllSessions(userId: string, excludeCurrent = true) {
  let query = supabase.from('sessions').delete().eq('user_id', userId);
  if (excludeCurrent) query = query.neq('is_current', true);
  const { error } = await query;
  if (error) throw error;
}

// ============================================================================
// AUDIT LOG OPERATIONS
// ============================================================================

export async function getAuditLogs(
  workspaceId: string, 
  options?: { limit?: number; offset?: number; action?: string; userId?: string }
): Promise<{ logs: AuditLog[]; total: number }> {
  let query = supabase
    .from('audit_logs')
    .select('*', { count: 'exact' })
    .eq('workspace_id', workspaceId);

  if (options?.action) query = query.eq('action', options.action);
  if (options?.userId) query = query.eq('actor_id', options.userId);

  query = query.order('created_at', { ascending: false });
  query = query.range(options?.offset || 0, (options?.limit || 50) - 1);

  const { data, error, count } = await query;
  if (error) throw error;
  return { logs: data || [], total: count || 0 };
}

export async function exportAuditLogs(workspaceId: string, format: 'csv' | 'json', startDate?: string, endDate?: string) {
  let query = supabase.from('audit_logs').select('*').eq('workspace_id', workspaceId);
  
  if (startDate) query = query.gte('created_at', startDate);
  if (endDate) query = query.lte('created_at', endDate);
  
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  
  if (format === 'json') {
    return JSON.stringify(data, null, 2);
  }
  
  if (!data || data.length === 0) return '';
  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','))
  ].join('\n');
  return csv;
}

// ============================================================================
// API KEY OPERATIONS
// ============================================================================

export async function getApiKeys(userId: string): Promise<ApiKey[]> {
  const { data, error } = await supabase
    .from('api_keys')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createApiKey(userId: string, name: string, permissions: string[] = []) {
  const key = `rnk_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
  const { data, error } = await supabase
    .from('api_keys')
    .insert({
      user_id: userId,
      name,
      key_hash: key,
      prefix: key.substring(0, 8),
      suffix: key.substring(key.length - 8),
      permissions,
      created_at: new Date().toISOString()
    })
    .select()
    .single();
  if (error) throw error;
  return { ...data, key };
}

export async function revokeApiKey(keyId: string) {
  const { error } = await supabase
    .from('api_keys')
    .delete()
    .eq('id', keyId);
  if (error) throw error;
}

// ============================================================================
// INTEGRATIONS OPERATIONS
// ============================================================================

export async function getConnectedApps(workspaceId: string): Promise<ConnectedApp[]> {
  const { data, error } = await supabase
    .from('connected_apps')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('connected_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function connectApp(workspaceId: string, provider: string, scopes: string[]) {
  const response = await fetch(`/api/integrations/${provider}/connect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ workspaceId, scopes })
  });
  if (!response.ok) throw new Error('Failed to connect app');
  return response.json();
}

export async function disconnectApp(appId: string) {
  const { error } = await supabase
    .from('connected_apps')
    .delete()
    .eq('id', appId);
  if (error) throw error;
}

// ============================================================================
// ALERT OPERATIONS
// ============================================================================

export async function getAlertConfigs(workspaceId: string): Promise<AlertConfig[]> {
  const { data, error } = await supabase
    .from('alert_configurations')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createAlertConfig(workspaceId: string, config: Omit<AlertConfig, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('alert_configurations')
    .insert({ ...config, workspace_id: workspaceId, created_at: new Date().toISOString() })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateAlertConfig(configId: string, updates: Partial<AlertConfig>) {
  const { data, error } = await supabase
    .from('alert_configurations')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', configId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteAlertConfig(configId: string) {
  const { error } = await supabase
    .from('alert_configurations')
    .delete()
    .eq('id', configId);
  if (error) throw error;
}

// ============================================================================
// SUBSCRIPTION OPERATIONS
// ============================================================================

export async function getSubscription(workspaceId: string): Promise<Subscription | null> {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('workspace_id', workspaceId)
    .eq('status', 'active')
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function createCheckoutSession(workspaceId: string, tier: string, seats: number) {
  const response = await fetch('/api/billing/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ workspaceId, tier, seats })
  });
  if (!response.ok) throw new Error('Failed to create checkout session');
  return response.json();
}

export async function createPortalSession(workspaceId: string) {
  const response = await fetch('/api/billing/portal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ workspaceId })
  });
  if (!response.ok) throw new Error('Failed to create portal session');
  return response.json();
}