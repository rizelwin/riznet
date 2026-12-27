// filepath: lib/security/detect.ts

"use client";

import { auditLog } from "./audit";
import type { SecurityAlert, SecurityContext, SecurityResult, SecurityAction } from "./types";
import { checkFailedLoginRule, checkNewIpRule } from "./rules";

export interface EnterpriseSecurityConfig {
  engine: {
    enableDeduplication: boolean;
    deduplicationWindowMs: number;
    ruleTimeoutMs: number;
    enableAuditLogging: boolean;
    circuitBreakerThreshold: number;
    circuitBreakerResetMs: number;
  };
  throttling: {
    enabled: boolean;
    limit: number;
    windowMs: number;
  };
  telemetry: {
    enabled: boolean;
    logLevel: "debug" | "info" | "warn" | "error";
  };
}

export interface SecurityRule {
  id: string;
  name: string;
  severity: SecurityAlert["severity"];
  execute: (context: SecurityContext) => Promise<SecurityAlert | null>;
}

const DEFAULT_CONFIG: EnterpriseSecurityConfig = {
  engine: {
    enableDeduplication: true,
    deduplicationWindowMs: 5 * 60 * 1000,
    ruleTimeoutMs: 3000,
    enableAuditLogging: true,
    circuitBreakerThreshold: 5,
    circuitBreakerResetMs: 60 * 1000,
  },
  throttling: {
    enabled: true,
    limit: 50,
    windowMs: 60 * 1000,
  },
  telemetry: {
    enabled: true,
    logLevel: "info",
  },
};

class LRUCache<K, V> {
  private cache = new Map<K, V>();
  private readonly maxSize: number;

  constructor(maxSize: number) {
    this.maxSize = maxSize;
  }

  get(key: K): V | undefined {
    const value = this.cache.get(key);
    if (value !== undefined) {
      this.cache.delete(key);
      this.cache.set(key, value);
    }
    return value;
  }

  set(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey);
      }
    }
    this.cache.set(key, value);
  }
}

class SecurityEngine {
  private config: EnterpriseSecurityConfig;
  private rules: SecurityRule[] = [];
  private deduplicationCache = new LRUCache<string, number>(10000);
  private throttleCache = new LRUCache<string, number[]>(5000);
  private circuitBreakerState = { failures: 0, lastFailure: 0, isOpen: false };

  constructor(config: Partial<EnterpriseSecurityConfig> = {}) {
    this.config = this.mergeConfig(DEFAULT_CONFIG, config);
    this.registerDefaultRules();
  }

  private mergeConfig(
    defaults: EnterpriseSecurityConfig,
    overrides: Partial<EnterpriseSecurityConfig>
  ): EnterpriseSecurityConfig {
    return {
      engine: { ...defaults.engine, ...overrides.engine },
      throttling: { ...defaults.throttling, ...overrides.throttling },
      telemetry: { ...defaults.telemetry, ...overrides.telemetry },
    };
  }

  private registerDefaultRules(): void {
    this.register({
      id: "failed_login",
      name: "Failed Login Attempt",
      severity: "high",
      execute: (ctx) => checkFailedLoginRule(ctx.userId),
    });

    this.register({
      id: "new_ip",
      name: "New IP Address Detected",
      severity: "medium",
      execute: (ctx) => checkNewIpRule(ctx.userId, ctx.ipHash),
    });
  }

  public register(rule: SecurityRule): void {
    if (this.rules.some((r) => r.id === rule.id)) {
      throw new Error(`Security rule with ID "${rule.id}" is already registered.`);
    }
    this.rules.push(rule);
  }

  public async evaluate(context: SecurityContext): Promise<SecurityResult> {
    const startTime = performance.now();
    this.log("info", `Starting security evaluation for user: ${context.userId}`);

    if (this.isCircuitBreakerOpen()) {
      this.log("warn", "Circuit breaker is open. Bypassing security checks.");
      return this.createResult([], startTime, { status: "bypassed", reason: "circuit_breaker_open" });
    }

    if (this.isThrottled(context.userId)) {
      this.log("warn", `User ${context.userId} is throttled.`);
      return this.createResult([], startTime, { status: "bypassed", throttled: true });
    }

    try {
      const alerts = await this.executeRules(context);
      const uniqueAlerts = this.config.engine.enableDeduplication
        ? this.deduplicateAlerts(alerts, context)
        : alerts;

      if (uniqueAlerts.length > 0 && this.config.engine.enableAuditLogging) {
        await this.logToAudit(context, uniqueAlerts);
      }

      this.updateThrottleState(context.userId, uniqueAlerts.length);
      this.recordSuccess();

      return this.createResult(uniqueAlerts, startTime, { status: "success" });
    } catch (error) {
      this.recordFailure();
      this.log("error", "Security evaluation failed", error);

      if (this.config.engine.enableAuditLogging) {
        await this.logFailureToAudit(context, error as Error);
      }

      return {
        suspicious: false,
        alerts: [],
        action: "monitor",
        metadata: {
          executionTimeMs: performance.now() - startTime,
          error: (error as Error).message,
          status: "failed",
        },
      };
    }
  }

  private async executeRules(context: SecurityContext): Promise<SecurityAlert[]> {
    const rulePromises = this.rules.map(async (rule) => {
      try {
        const alert = await this.executeWithTimeout(
          () => rule.execute(context),
          this.config.engine.ruleTimeoutMs
        );
        
        if (alert) {
          return this.enrichAlert(alert, rule, context);
        }
        return null;
      } catch (error) {
        this.log("error", `Rule ${rule.id} execution failed`, error);
        return null;
      }
    });

    const results = await Promise.allSettled(rulePromises);
    return results
      .filter((res): res is PromiseFulfilledResult<SecurityAlert | null> => res.status === "fulfilled")
      .map((res) => res.value)
      .filter((alert): alert is SecurityAlert => alert !== null);
  }

  private async executeWithTimeout<T>(
    fn: () => Promise<T>,
    timeoutMs: number
  ): Promise<T | null> {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), timeoutMs);
      fn()
        .then((res) => {
          clearTimeout(timer);
          resolve(res);
        })
        .catch(() => {
          clearTimeout(timer);
          resolve(null);
        });
    });
  }

  private enrichAlert(
    alert: SecurityAlert,
    rule: SecurityRule,
    context: SecurityContext
  ): SecurityAlert {
    return {
      ...alert,
      ruleId: rule.id,
      ruleName: rule.name,
      severity: alert.severity || rule.severity,
      timestamp: alert.timestamp || new Date().toISOString(),
      context: {
        ...alert.context,
        userId: context.userId,
        ipHash: context.ipHash,
        userAgent: context.userAgent,
        engineVersion: "enterprise-v2.0",
      },
    };
  }

  private deduplicateAlerts(
    alerts: SecurityAlert[],
    context: SecurityContext
  ): SecurityAlert[] {
    const unique: SecurityAlert[] = [];
    const now = Date.now();
    const windowMs = this.config.engine.deduplicationWindowMs;

    for (const alert of alerts) {
      const key = `${context.userId}:${alert.ruleId}:${context.ipHash}`;
      const lastSeen = this.deduplicationCache.get(key);

      if (lastSeen === undefined || now - lastSeen > windowMs) {
        unique.push(alert);
        this.deduplicationCache.set(key, now);
      }
    }

    return unique;
  }

  private isThrottled(userId: string): boolean {
    if (!this.config.throttling.enabled) return false;

    const now = Date.now();
    const windowMs = this.config.throttling.windowMs;
    const limit = this.config.throttling.limit;

    const timestamps = (this.throttleCache.get(userId) || []).filter(
      (t) => now - t < windowMs
    );

    if (timestamps.length >= limit) {
      return true;
    }

    this.throttleCache.set(userId, timestamps);
    return false;
  }

  private updateThrottleState(userId: string, alertCount: number): void {
    if (!this.config.throttling.enabled || alertCount === 0) return;

    const now = Date.now();
    const windowMs = this.config.throttling.windowMs;
    const timestamps = this.throttleCache.get(userId) || [];

    for (let i = 0; i < alertCount; i++) {
      timestamps.push(now);
    }

    this.throttleCache.set(
      userId,
      timestamps.filter((t) => now - t < windowMs)
    );
  }

  private determineAction(alerts: SecurityAlert[]): SecurityAction {
    if (alerts.length === 0) return "allow";

    const hasCritical = alerts.some((a) => a.severity === "critical");
    const hasHigh = alerts.some((a) => a.severity === "high");

    if (hasCritical) return "block";
    if (hasHigh) return "challenge";
    return "monitor";
  }

  private isCircuitBreakerOpen(): boolean {
    if (this.circuitBreakerState.isOpen) {
      const now = Date.now();
      if (now - this.circuitBreakerState.lastFailure > this.config.engine.circuitBreakerResetMs) {
        this.circuitBreakerState.isOpen = false;
        this.circuitBreakerState.failures = 0;
      } else {
        return true;
      }
    }
    return false;
  }

  private recordSuccess(): void {
    this.circuitBreakerState.failures = 0;
  }

  private recordFailure(): void {
    this.circuitBreakerState.failures++;
    this.circuitBreakerState.lastFailure = Date.now();
    if (this.circuitBreakerState.failures >= this.config.engine.circuitBreakerThreshold) {
      this.circuitBreakerState.isOpen = true;
    }
  }

  private createResult(
    alerts: SecurityAlert[],
    startTime: number,
    extraMetadata: Record<string, any> = {}
  ): SecurityResult {
    return {
      suspicious: alerts.length > 0,
      alerts,
      action: this.determineAction(alerts),
      metadata: {
        executionTimeMs: performance.now() - startTime,
        rulesEvaluated: this.rules.length,
        alertsFiltered: 0,
        ...extraMetadata,
      },
    };
  }

  private async logToAudit(context: SecurityContext, alerts: SecurityAlert[]): Promise<void> {
    try {
      await Promise.all(
        alerts.map((alert) =>
          auditLog({
            userId: context.userId,
            action: `security_alert_${alert.ruleId}`,
            metadata: { 
              alert, 
              event_type: "security_alert",
              ipHash: context.ipHash,
              severity: alert.severity 
            },
            severity: alert.severity === "critical" ? "critical" : "warning",
            status: "success",
          })
        )
      );
    } catch (err) {
      this.log("error", "Audit logging failed", err);
    }
  }

  private async logFailureToAudit(context: SecurityContext, error: Error): Promise<void> {
    try {
      await auditLog({
        userId: context.userId,
        action: "security_detection_failure",
        metadata: { error: error.message, ipHash: context.ipHash },
        severity: "error",
        status: "failed",
      });
    } catch (err) {
      this.log("error", "Audit failure logging failed", err);
    }
  }

  private log(level: "debug" | "info" | "warn" | "error", message: string, error?: unknown): void {
    if (!this.config.telemetry.enabled) return;
    
    const levels = ["debug", "info", "warn", "error"];
    if (levels.indexOf(level) < levels.indexOf(this.config.telemetry.logLevel)) return;

    const prefix = `[SecurityEngine][${level.toUpperCase()}]`;
    if (error) {
      console[level === "warn" ? "warn" : "error"](`${prefix} ${message}`, error);
    } else {
      console[level === "debug" ? "debug" : level === "info" ? "info" : "warn"](`${prefix} ${message}`);
    }
  }
}

export const securityEngine = new SecurityEngine();

export async function detectSuspiciousActivity(
  userId: string,
  ipHash: string,
  options?: {
    config?: Partial<EnterpriseSecurityConfig>;
    context?: Partial<Omit<SecurityContext, "userId" | "ipHash">>;
  }
): Promise<SecurityResult> {
  const engine = options?.config ? new SecurityEngine(options.config) : securityEngine;
  return engine.evaluate({
    userId,
    ipHash,
    ...options?.context,
  });
}