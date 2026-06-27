// lib/dev-mode.ts
//export const DEV_MODE = true; // true for localhost
export const DEV_MODE = false;

export function isDevMode(): boolean {
  return DEV_MODE;
}

export function getDevModeWarning(): string | null {
  return DEV_MODE ? '⚠️ DEV MODE - Auth Bypassed' : null;
}

export function getDevUser() {
  if (!DEV_MODE) {
    return {
      id: 'dev-fallback-user',
      email: 'dev@localhost.com',
      role: 'customer'
    };
  }

  return {
    id: 'dev-admin-uuid-12345',
    email: 'rizelwinhaner@gmail.com',
    role: 'admin',
    name: 'Dev Admin'
  };
}


export function getDevUserRole(): string {
  if (!DEV_MODE) return 'customer';
  return 'admin';
}