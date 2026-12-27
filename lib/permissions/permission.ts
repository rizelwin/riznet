import type { UserProfile } from "@/types";

import { hasRole } from "./roles";

export function isAuthenticated(
  profile: UserProfile | null
) {
  return profile !== null;
}

export function isAdmin(
  profile: UserProfile | null
) {
  if (!profile) return false;

  return hasRole(profile.role, "admin");
}

export function isSuperAdmin(
  profile: UserProfile | null
) {
  if (!profile) return false;

  return profile.role === "super_admin";
}

export function requiresMfa(
  profile: UserProfile | null
) {
  if (!profile) return false;

  return (
    isAdmin(profile) &&
    !profile.two_factor_enabled
  );
}