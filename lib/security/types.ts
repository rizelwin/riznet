// filepath: lib/security/types.ts

export type SecuritySeverity = "low" | "medium" | "high" | "critical";
export type SecurityAction = "allow" | "monitor" | "challenge" | "block";
export type SecurityStatus = "success" | "failed" | "bypassed";

export type AuditSeverity = SecuritySeverity | "warning" | "error";

export interface SecurityContext {
  userId: string;
  ipHash: string;
  userAgent?: string;
  requestId?: string;
  timestamp?: number;
}

export interface SecurityAlert {
  id?: string;
  ruleId: string;
  ruleName?: string;
  severity: SecuritySeverity;
  timestamp: string;
  message?: string;
  context?: Record<string, any>;
}

export interface SecurityResult {
  suspicious: boolean;
  alerts: SecurityAlert[];
  action: SecurityAction;
  metadata: {
    executionTimeMs: number;
    rulesEvaluated?: number;
    alertsFiltered?: number;
    status?: SecurityStatus;
    error?: string;
    [key: string]: any;
  };
}

export interface AuditLogPayload {
  userId: string;
  action: string;
  metadata?: Record<string, any>;
  severity: AuditSeverity;
  status: "success" | "failed";
  timestamp?: string;
}