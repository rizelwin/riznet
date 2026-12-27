// lib/ads-config.ts

export interface AdUnitConfig {
  key: string;
  width: number;
  height?: number;
  invokeUrl: string;
  isNative?: boolean;
  containerId?: string;
}

const EMPTY_UNIT: AdUnitConfig = {
  key: '',
  width: 0,
  height: 0,
  invokeUrl: '',
  isNative: false,
  containerId: '',
};

export const ADSTERRA_CONFIG = {
  SMARTLINK_URL: '',
  TARGET_BUTTONS: [] as string[],
  SAFE_ROUTES: [] as string[],
  SESSION_THROTTLE_COOKIE: '',
  THROTTLE_EXPIRY_HOURS: 0,
  GLOBAL_SCRIPTS: [] as string[],

  UNITS: {
    BANNER_160x300: EMPTY_UNIT,
    NATIVE_BANNER: EMPTY_UNIT,
    BANNER_160x600: EMPTY_UNIT,
    BANNER_320x50: EMPTY_UNIT,
    BANNER_728x90: EMPTY_UNIT,
    BANNER_468x60: EMPTY_UNIT,
    BANNER_300x250: EMPTY_UNIT,
  } as const satisfies Record<string, AdUnitConfig>,
};

export function getSmartlinkUrl(originalUrl: string, currentPath: string): string {
  return originalUrl;
}
