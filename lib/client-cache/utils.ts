import { MAX_CACHE_ITEM_SIZE } from './config';

export const calculateSize = (obj: unknown): number => {
  try {
    return new Blob([JSON.stringify(obj)]).size;
  } catch {
    return Infinity;
  }
};


export const isExpired = (timestamp: number, ttl: number): boolean => {
  return Date.now() - timestamp > ttl;
};


export const cleanExpiredItems = (): void => {
  if (typeof window === 'undefined') return;

  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (!key) continue;

      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;

        const item = JSON.parse(raw);
        if (item?.timestamp && item?.ttl && isExpired(item.timestamp, item.ttl)) {
          localStorage.removeItem(key);
        }
      } catch {
      }
    }
  } catch (error) {
    console.warn('[client-cache] Gagal membersihkan cache:', error);
  }
};


export const startAutoClean = (interval: number): void => {
  if (typeof window === 'undefined') return;
  cleanExpiredItems();
  setInterval(cleanExpiredItems, interval);
};