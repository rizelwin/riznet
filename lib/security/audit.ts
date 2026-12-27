// filepath: lib/security/audit.ts

import type { AuditLogPayload, AuditSeverity } from "./types";

export async function auditLog(payload: AuditLogPayload): Promise<void> {
  // Enterprise implementation: Send to centralized logging (Datadog, Splunk, Supabase, CloudWatch)
  try {
    const logEntry: AuditLogPayload = {
      ...payload,
      timestamp: payload.timestamp || new Date().toISOString(),
    };

    // Example: await fetch('/api/audit', { method: 'POST', body: JSON.stringify(logEntry) });
    console.log("[AuditLog]", logEntry);
  } catch (error) {
    console.error("[AuditLog] Failed to write audit log", error);
  }
}

export async function logAdminAccess(
  userId: string,
  action: string,
  metadata?: Record<string, any>
): Promise<void> {
  await auditLog({
    userId,
    action: `admin_${action}`,
    metadata: {
      ...metadata,
      accessType: "admin_dashboard",
      timestamp: new Date().toISOString(),
    },
    severity: "low" as AuditSeverity,
    status: "success",
  });
}

export async function logSecurityEvent(
  userId: string,
  action: string,
  severity: AuditSeverity,
  metadata?: Record<string, any>
): Promise<void> {
  await auditLog({
    userId,
    action: `security_${action}`,
    metadata: {
      ...metadata,
      eventType: "security",
      timestamp: new Date().toISOString(),
    },
    severity,
    status: "success",
  });
}

export async function logAuthEvent(
  userId: string,
  action: string,
  status: "success" | "failed",
  metadata?: Record<string, any>
): Promise<void> {
  await auditLog({
    userId,
    action: `auth_${action}`,
    metadata: {
      ...metadata,
      eventType: "authentication",
      timestamp: new Date().toISOString(),
    },
    severity: status === "failed" ? "warning" : "low",
    status,
  });
}