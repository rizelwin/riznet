// types/auth.ts

import type { User, Session, AuthChangeEvent } from "@supabase/supabase-js";
import type { UserProfile } from "./profile";

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;

  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
}

export interface SignInInput {
  email: string;
  password: string;
  remember?: boolean;
}

export interface SignUpInput {
  email: string;
  password: string;
  username?: string;
  fullName?: string;
  phone?: string;
}

export interface OAuthSignInInput {
  provider: "google" | "facebook" | "apple" | "github";
  redirectTo?: string;
}

export interface ResetPasswordInput {
  email: string;
  redirectTo?: string;
}

export interface UpdatePasswordInput {
  newPassword: string;
  confirmPassword: string;
}

export interface AuthResult {
  success: boolean;
  error?: string;
  user?: User | null;
  session?: Session | null;
}

export interface SignUpResult extends AuthResult {
  requiresEmailConfirmation?: boolean;
}

export type AuthEvent = AuthChangeEvent;

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
  strength: "weak" | "fair" | "good" | "strong";
}

export interface EmailValidation {
  isValid: boolean;
  error?: string;
}

export function validatePassword(password: string): PasswordValidation {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  let strength: PasswordValidation["strength"] = "weak";
  if (errors.length === 0) {
    if (password.length >= 12 && /[^A-Za-z0-9]/.test(password)) {
      strength = "strong";
    } else if (password.length >= 10) {
      strength = "good";
    } else {
      strength = "fair";
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    strength,
  };
}

export function validateEmail(email: string): EmailValidation {
  if (!email) {
    return { isValid: false, error: "Email is required" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "Invalid email format" };
  }

  return { isValid: true };
}

export type UserRole = "user" | "admin" | "super_admin";

export function isAdminRole(role?: string | null): boolean {
  if (!role) return false;
  const normalizedRole = role.toLowerCase();
  return normalizedRole === "admin" || normalizedRole === "super_admin";
}

export function isSuperAdminRole(role?: string | null): boolean {
  if (!role) return false;
  return role.toLowerCase() === "super_admin";
}

export const ADMIN_EMAILS = ["rizelwinhaner@gmail.com"];

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}