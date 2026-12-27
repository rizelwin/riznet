// lib/auth-helpers.ts
import { Capacitor } from '@capacitor/core';

export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  return Capacitor.isNativePlatform();
}

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';
}

export function getAuthCallbackUrl(path?: string): string {
  if (isNativeApp()) {
    return `riznet://auth/callback${path ? `?next=${encodeURIComponent(path)}` : ''}`;
  }
  
  const baseUrl = getBaseUrl();
  const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '/dashboard';
  
  return `${baseUrl}/auth/callback?next=${encodeURIComponent(normalizedPath)}`;
}

export function createSafeRedirectUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getBaseUrl()}${normalizedPath}`;
}

export function getOAuthRedirectUrl(nextPath: string = '/dashboard'): string {
  if (isNativeApp()) {
    return `riznet://auth/callback?next=${encodeURIComponent(nextPath)}`;
  }
  
  return `${getBaseUrl()}/auth/callback?next=${encodeURIComponent(nextPath)}`;
}