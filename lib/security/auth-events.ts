// lib/security/auth-events.ts
import type { AuthChangeEvent } from "@supabase/supabase-js";

export const AUTH_SECURITY_EVENTS = {
  LOGIN_SUCCESS: "auth_login_success",
  LOGIN_FAILED: "auth_login_failed",
  LOGOUT: "auth_logout",
  PASSWORD_RESET_REQUESTED: "auth_password_reset_requested",
  PASSWORD_RESET_COMPLETED: "auth_password_reset_completed",
  MFA_CHALLENGED: "auth_mfa_challenged",
  MFA_VERIFIED: "auth_mfa_verified",
} as const;

export type AuthSecurityEvent = typeof AUTH_SECURITY_EVENTS[keyof typeof AUTH_SECURITY_EVENTS];

export const AUDIT_EVENTS: Partial<Record<AuthChangeEvent, AuthSecurityEvent>> = {
  SIGNED_IN: AUTH_SECURITY_EVENTS.LOGIN_SUCCESS,
  SIGNED_OUT: AUTH_SECURITY_EVENTS.LOGOUT,
  PASSWORD_RECOVERY: AUTH_SECURITY_EVENTS.PASSWORD_RESET_REQUESTED,
  MFA_CHALLENGE_VERIFIED: AUTH_SECURITY_EVENTS.MFA_VERIFIED,
};