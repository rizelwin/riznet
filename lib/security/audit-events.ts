// filepath: lib/security/audit-events.ts

export const SECURITY_AUDIT_EVENTS = {
  DETECTION_SUCCESS: "security_detection_success",
  DETECTION_FAILURE: "security_detection_failure",
  ALERT_TRIGGERED: "security_alert_triggered",
  RULE_TIMEOUT: "security_rule_timeout",
  CIRCUIT_BREAKER_OPEN: "security_circuit_breaker_open",
  THROTTLE_LIMIT_REACHED: "security_throttle_limit_reached",
} as const;

export type SecurityAuditEvent = typeof SECURITY_AUDIT_EVENTS[keyof typeof SECURITY_AUDIT_EVENTS];