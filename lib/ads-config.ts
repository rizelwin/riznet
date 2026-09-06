// lib/ads-config.ts
export const ADSTERRA_CONFIG = {
  SMARTLINK_URL: 'https://www.profitableratecpmnetwork.com/sqqgsgdf?key=6b8870f07f0bfe2f8799e51207c44eaf',
  
  TARGET_BUTTONS: [
    '/artikel',
    '/blog',
    '/download',
    '#whatsapp',
  ],
};

export function getSmartlinkUrl(originalUrl: string): string {
  if (ADSTERRA_CONFIG.TARGET_BUTTONS.some(target => originalUrl.includes(target))) {
    return ADSTERRA_CONFIG.SMARTLINK_URL;
  }
  return originalUrl;
}