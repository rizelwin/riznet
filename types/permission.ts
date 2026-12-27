// types/permission.ts

// ============================================
// USER ROLE (Lowercase - konsisten dengan lib/permissions)
// ============================================

export type UserRole = "user" | "admin" | "super_admin";

// ============================================
// PERMISSION TYPES
// ============================================

export type Permission =
  | "read:profile"
  | "write:profile"
  | "delete:profile"
  | "read:users"
  | "write:users"
  | "delete:users"
  | "read:services"
  | "write:services"
  | "delete:services"
  | "read:reviews"
  | "write:reviews"
  | "delete:reviews"
  | "read:comments"
  | "write:comments"
  | "delete:comments"
  | "manage:settings"
  | "manage:billing"
  | "manage:team";

// ============================================
// ROLE HIERARCHY (Reference - actual logic di lib/permissions/roles.ts)
// ============================================

export const ROLE_LEVELS: Record<UserRole, number> = {
  user: 1,
  admin: 2,
  super_admin: 3,
};

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}