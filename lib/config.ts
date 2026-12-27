// lib/config.ts

export const APP_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://riznetofficial.com';


export const AUTH_ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
  CALLBACK: '/auth/callback',
} as const;


export function buildLoginUrl(redirectPath?: string): string {
  if (redirectPath) {
    const encodedRedirect = encodeURIComponent(redirectPath);
    return `${AUTH_ROUTES.LOGIN}?redirect=${encodedRedirect}`;
  }
  return AUTH_ROUTES.LOGIN;
}

export function buildSignupUrl(redirectPath?: string): string {
  if (redirectPath) {
    const encodedRedirect = encodeURIComponent(redirectPath);
    return `${AUTH_ROUTES.SIGNUP}?redirect=${encodedRedirect}`;
  }
  return AUTH_ROUTES.SIGNUP;
}

export function buildCallbackUrl(nextPath: string = '/dashboard'): string {
  const encodedNext = encodeURIComponent(nextPath);
  return `${APP_BASE_URL}${AUTH_ROUTES.CALLBACK}?next=${encodedNext}`;
}

export function buildAuthRedirectUrl(currentPath: string, endpoint: 'login' | 'signup' | 'forgot-password' = 'login'): string {
  const redirectParam = encodeURIComponent(`${APP_BASE_URL}${currentPath}`);
  
  switch (endpoint) {
    case 'login':
      return `${AUTH_ROUTES.LOGIN}?redirect=${redirectParam}`;
    case 'signup':
      return `${AUTH_ROUTES.SIGNUP}?redirect=${redirectParam}`;
    case 'forgot-password':
      return `${AUTH_ROUTES.FORGOT_PASSWORD}?redirect=${redirectParam}`;
    default:
      return `${AUTH_ROUTES.LOGIN}?redirect=${redirectParam}`;
  }
}


export const SUPABASE_AUTH_CONFIG = {
  redirectTo: `${APP_BASE_URL}${AUTH_ROUTES.CALLBACK}`,
  siteUrl: APP_BASE_URL,
  additionalRedirectUrls: [
    `${APP_BASE_URL}${AUTH_ROUTES.CALLBACK}`,
    'riznet://auth/callback',
  ],
} as const;