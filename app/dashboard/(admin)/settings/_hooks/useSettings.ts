// ============================================================================
// Enterprise Settings Hook
// Centralized state management with error handling
// ============================================================================

import { useState, useCallback } from "react";
import { toast } from "sonner";
import * as api from "../_lib/api";

export function useSettings(userId: string, workspaceId?: string) {
  const [loading, setLoading] = useState(false);

  const withLoading = async <T,>(fn: () => Promise<T>, successMsg?: string): Promise<T | undefined> => {
    setLoading(true);
    try {
      const result = await fn();
      if (successMsg) toast.success(successMsg);
      return result;
    } catch (error: any) {
      toast.error("Operation failed", { description: error.message });
      return undefined;
    } finally {
      setLoading(false);
    }
  };

  // Profile
  const updateProfile = useCallback((updates: any) => 
    withLoading(() => api.updateProfile(userId, updates), "Profile updated"), [userId]);

  const uploadAvatar = useCallback((file: File) => 
    withLoading(() => api.uploadAvatar(userId, file), "Avatar uploaded"), [userId]);

  // Workspace
  const updateWorkspace = useCallback((updates: any) => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.updateWorkspace(workspaceId, updates), "Workspace updated");
  }, [workspaceId]);

  // Team
  const getTeamMembers = useCallback(() => {
    if (!workspaceId) return Promise.resolve([]);
    return withLoading(() => api.getTeamMembers(workspaceId));
  }, [workspaceId]);

  const inviteTeamMember = useCallback((email: string, role: string) => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.inviteTeamMember(workspaceId, email, role, userId), "Invitation sent");
  }, [workspaceId, userId]);

  const updateMemberRole = useCallback((memberId: string, newRole: string) => 
    withLoading(() => api.updateMemberRole(memberId, newRole), "Role updated"), []);

  const removeTeamMember = useCallback((memberId: string) => 
    withLoading(() => api.removeTeamMember(memberId), "Member removed"), []);

  // Sessions
  const getSessions = useCallback(() => 
    withLoading(() => api.getSessions(userId)), [userId]);

  const revokeSession = useCallback((sessionId: string) => 
    withLoading(() => api.revokeSession(sessionId), "Session revoked"), []);

  const revokeAllSessions = useCallback(() => 
    withLoading(() => api.revokeAllSessions(userId), "All sessions revoked"), [userId]);

  // Audit Logs
  const getAuditLogs = useCallback((options?: any) => {
    if (!workspaceId) return Promise.resolve({ logs: [], total: 0 });
    return withLoading(() => api.getAuditLogs(workspaceId, options));
  }, [workspaceId]);

  const exportAuditLogs = useCallback((format: 'csv' | 'json', startDate?: string, endDate?: string) => {
    if (!workspaceId) return Promise.resolve('');
    return withLoading(() => api.exportAuditLogs(workspaceId, format, startDate, endDate));
  }, [workspaceId]);

  // API Keys
  const getApiKeys = useCallback(() => 
    withLoading(() => api.getApiKeys(userId)), [userId]);

  const createApiKey = useCallback((name: string, permissions: string[] = []) => 
    withLoading(() => api.createApiKey(userId, name, permissions), "API key created"), [userId]);

  const revokeApiKey = useCallback((keyId: string) => 
    withLoading(() => api.revokeApiKey(keyId), "API key revoked"), []);

  // Integrations
  const getConnectedApps = useCallback(() => {
    if (!workspaceId) return Promise.resolve([]);
    return withLoading(() => api.getConnectedApps(workspaceId));
  }, [workspaceId]);

  const connectApp = useCallback((provider: string, scopes: string[]) => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.connectApp(workspaceId, provider, scopes), "App connected");
  }, [workspaceId]);

  const disconnectApp = useCallback((appId: string) => 
    withLoading(() => api.disconnectApp(appId), "App disconnected"), []);

  // Alerts
  const getAlertConfigs = useCallback(() => {
    if (!workspaceId) return Promise.resolve([]);
    return withLoading(() => api.getAlertConfigs(workspaceId));
  }, [workspaceId]);

  const createAlertConfig = useCallback((config: any) => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.createAlertConfig(workspaceId, config), "Alert created");
  }, [workspaceId]);

  const updateAlertConfig = useCallback((configId: string, updates: any) => 
    withLoading(() => api.updateAlertConfig(configId, updates), "Alert updated"), []);

  const deleteAlertConfig = useCallback((configId: string) => 
    withLoading(() => api.deleteAlertConfig(configId), "Alert deleted"), []);

  // Subscription
  const getSubscription = useCallback(() => {
    if (!workspaceId) return Promise.resolve(null);
    return withLoading(() => api.getSubscription(workspaceId));
  }, [workspaceId]);

  const createCheckoutSession = useCallback((tier: string, seats: number) => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.createCheckoutSession(workspaceId, tier, seats));
  }, [workspaceId]);

  const createPortalSession = useCallback(() => {
    if (!workspaceId) return Promise.resolve(undefined);
    return withLoading(() => api.createPortalSession(workspaceId));
  }, [workspaceId]);

  return {
    loading,
    // Profile
    updateProfile,
    uploadAvatar,
    // Workspace
    updateWorkspace,
    // Team
    getTeamMembers,
    inviteTeamMember,
    updateMemberRole,
    removeTeamMember,
    // Sessions
    getSessions,
    revokeSession,
    revokeAllSessions,
    // Audit
    getAuditLogs,
    exportAuditLogs,
    // API Keys
    getApiKeys,
    createApiKey,
    revokeApiKey,
    // Integrations
    getConnectedApps,
    connectApp,
    disconnectApp,
    // Alerts
    getAlertConfigs,
    createAlertConfig,
    updateAlertConfig,
    deleteAlertConfig,
    // Subscription
    getSubscription,
    createCheckoutSession,
    createPortalSession,
  };
}