export const DEV_MODE = false;

export interface DevUser {
  id: string;
  email: string;
  role: string;
  full_name: string;
  avatar_url?: string;
  is_admin: boolean;
  is_super_admin: boolean;
  created_at: string;
  phone?: string;
}

export interface DevProfile {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_admin: boolean;
  is_super_admin: boolean;
  avatar_url?: string;
  phone: string;
  created_at: string;
}

export function isDevMode(): boolean {
  return DEV_MODE;
}

export function getDevModeWarning(): string | null {
  return DEV_MODE ? '⚠️ DEV MODE - Auth Bypassed' : null;
}

export function getDevUser(): DevUser {
  return {
    id: 'dev-admin-uuid-12345-67890',
    email: 'rizelwinhaner@gmail.com',
    role: 'super_admin',
    full_name: 'Dev Admin (Localhost)',
    avatar_url: undefined,
    is_admin: true,
    is_super_admin: true,
    created_at: new Date().toISOString(),
    phone: '+6282257660240',
  };
}

export function getDevProfile(): DevProfile {
  const user = getDevUser();
  return {
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    role: user.role,
    is_admin: user.is_admin,
    is_super_admin: user.is_super_admin,
    avatar_url: user.avatar_url,
    phone: user.phone || '+6282257660240',
    created_at: user.created_at,
  };
}

export function shouldBypassAuth(pathname: string): boolean {
  if (!DEV_MODE) return false;
  
  const protectedPrefixes = [
    '/dashboard',
    '/settings',
    '/tracking',
    '/admin',
    '/account',
    '/services',
    '/orders',
    '/billing',
    '/subscriptions',
  ];
  
  return protectedPrefixes.some(prefix => pathname.startsWith(prefix));
}

export function getProtectedRoutes(): string[] {
  return [
    '/dashboard',
    '/dashboard/*',
    '/settings',
    '/settings/*',
    '/tracking',
    '/tracking/*',
    '/admin',
    '/admin/*',
    '/account',
    '/account/*',
    '/services',
    '/services/*',
    '/orders',
    '/orders/*',
    '/billing',
    '/billing/*',
    '/subscriptions',
    '/subscriptions/*',
  ];
}

export function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

export function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

export function getEnvironmentInfo() {
  return {
    NODE_ENV: process.env.NODE_ENV,
    DEV_MODE,
    isDev: isDevelopment(),
    isProd: isProduction(),
    devUser: DEV_MODE ? getDevUser() : null,
  };
}

export function logDevModeInfo() {
  if (DEV_MODE && typeof window !== 'undefined') {
    console.log('%c DEVELOPMENT MODE ACTIVE', 'color: #f59e0b; font-weight: bold; font-size: 14px;');
    console.log('%c  Authentication is bypassed for development', 'color: #f59e0b;');
    console.log('%c Using dev user:', 'color: #3b82f6;', getDevUser());
    console.log('%c Protected routes accessible without login:', 'color: #10b981;', getProtectedRoutes());
    console.log('%c Role:', 'color: #a855f7;', getDevUser().role);
    console.log('%c Admin:', 'color: #10b981;', getDevUser().is_admin);
    console.log('%c Super Admin:', 'color: #f59e0b;', getDevUser().is_super_admin);
  }
}

if (typeof window !== 'undefined' && DEV_MODE) {
  logDevModeInfo();
}