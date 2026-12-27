// filepath: lib/security/alerts.ts

import type { SecurityAlert } from "./types";

export function formatAlertForNotification(alert: SecurityAlert): string {
  return `[${alert.severity.toUpperCase()}] ${alert.ruleName || alert.ruleId}: ${alert.message || "Suspicious activity detected."}`;
}

export function shouldSendRealtimeAlert(alert: SecurityAlert): boolean {
  return alert.severity === "critical" || alert.severity === "high";
}