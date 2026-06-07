// lib/config.ts

export const AUTH_BASE_URL = process.env.NEXT_PUBLIC_AUTH_URL || 'https://auth-riznet.vercel.app';
export const APP_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://riznetofficial.com';

export function buildAuthRedirectUrl(currentPath: string, endpoint: 'login' | 'register' | 'forgot-password' = 'login'): string {
  const redirectParam = encodeURIComponent(`${APP_BASE_URL}${currentPath}`);
  return `${AUTH_BASE_URL}/auth/${endpoint}?redirect=${redirectParam}`;
}