export const USER_ROLES = {
  GUEST: 'guest',
  USER: 'user',
  PREMIUM: 'premium',
  BUSINESS: 'business',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  guest: [
    'view:public_content',
    'view:articles',
    'view:services',
  ],
  user: [
    'view:public_content',
    'view:articles',
    'view:services',
    'create:cart',
    'create:orders',
    'view:own_orders',
    'view:own_profile',
    'update:own_profile',
  ],
  premium: [
    'view:public_content',
    'view:articles',
    'view:services',
    'create:cart',
    'create:orders',
    'view:own_orders',
    'view:own_profile',
    'update:own_profile',
    'access:premium_features',
    'priority:support',
  ],
  business: [
    'view:public_content',
    'view:articles',
    'view:services',
    'create:cart',
    'create:orders',
    'view:own_orders',
    'view:own_profile',
    'update:own_profile',
    'access:premium_features',
    'priority:support',
    'access:business_features',
    'manage:team',
  ],
  admin: [
    'view:public_content',
    'view:articles',
    'view:services',
    'create:cart',
    'create:orders',
    'view:own_orders',
    'view:own_profile',
    'update:own_profile',
    'access:premium_features',
    'priority:support',
    'access:business_features',
    'manage:team',
    'view:all_users',
    'manage:users',
    'view:all_orders',
    'manage:orders',
    'view:analytics',
    'manage:content',
    'manage:settings',
  ],
  super_admin: [
    'view:public_content',
    'view:articles',
    'view:services',
    'create:cart',
    'create:orders',
    'view:own_orders',
    'view:own_profile',
    'update:own_profile',
    'access:premium_features',
    'priority:support',
    'access:business_features',
    'manage:team',
    'view:all_users',
    'manage:users',
    'view:all_orders',
    'manage:orders',
    'view:analytics',
    'manage:content',
    'manage:settings',
    'manage:system',
    'manage:database',
    'manage:billing',
  ],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  guest: 'Tamu',
  user: 'Pengguna',
  premium: 'Premium',
  business: 'Bisnis',
  admin: 'Administrator',
  super_admin: 'Super Administrator',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  guest: 'bg-gray-500/10 text-gray-600',
  user: 'bg-blue-500/10 text-blue-600',
  premium: 'bg-purple-500/10 text-purple-600',
  business: 'bg-indigo-500/10 text-indigo-600',
  admin: 'bg-orange-500/10 text-orange-600',
  super_admin: 'bg-red-500/10 text-red-600',
};

export const hasPermission = (role: UserRole, permission: string): boolean => {
  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
};

export const hasAnyPermission = (role: UserRole, permissions: string[]): boolean => {
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  return permissions.some(p => rolePermissions.includes(p));
};

export const hasAllPermissions = (role: UserRole, permissions: string[]): boolean => {
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  return permissions.every(p => rolePermissions.includes(p));
};
