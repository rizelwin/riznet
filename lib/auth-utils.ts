import { Capacitor } from '@capacitor/core';

/**
 */
export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  return Capacitor.isNativePlatform();
}

/**
 * Get base URL
 */
export function getBaseUrl(): string {
  if (isNativeApp()) {
    return '';
  }
  
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';
}

/**
 * Get callback URL
 */
export function getAuthCallbackUrl(path: string = '/auth/mobile-callback'): string {
  if (isNativeApp()) {

    return `https://riznetofficial.com${path}?native=true`;
  }
  
  return `${getBaseUrl()}${path}`;
}

/**
 * Create safe redirect URL
 */
export function createSafeRedirectUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  if (isNativeApp()) {
    return normalizedPath;
  }
  
  return `${getBaseUrl()}${normalizedPath}`;
}