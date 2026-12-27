import type { UserRole } from "@/types";

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  user: 1,
  admin: 2,
  super_admin: 3,
};

export function hasRole(
  current: UserRole,
  required: UserRole
) {
  return ROLE_HIERARCHY[current] >= ROLE_HIERARCHY[required];
}