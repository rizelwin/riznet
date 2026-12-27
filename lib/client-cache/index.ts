import { CachedItem } from './types';
import { calculateSize, startAutoClean, isExpired } from './utils';
import { MAX_CACHE_ITEM_SIZE, DEFAULT_TTL_MS, AUTO_CLEAN_INTERVAL } from './config';


if (typeof window !== 'undefined') {
  startAutoClean(AUTO_CLEAN_INTERVAL);
}

export const setCacheItem = <T>(
  key: string,
  value: T,
  ttlMs: number = DEFAULT_TTL_MS
): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    const size = calculateSize(value);
    if (size > MAX_CACHE_ITEM_SIZE) {
      console.warn(`[client-cache] Gagal simpan "${key}": ${size} bytes > ${MAX_CACHE_ITEM_SIZE} bytes`);
      return false;
    }

    const item: CachedItem<T> = {
      value,
      timestamp: Date.now(),
      ttl: ttlMs,
    };

    localStorage.setItem(key, JSON.stringify(item));
    return true;
  } catch (error) {
    console.error('[client-cache] Gagal menyimpan cache:', error);
    return false;
  }
};

export const getCacheItem = <T>(key: string): T | null => {
  if (typeof window === 'undefined') return null;

  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const item = JSON.parse(raw) as CachedItem<T>;


    if (!item?.timestamp || !item?.ttl) {
      localStorage.removeItem(key);
      return null;
    }


    if (isExpired(item.timestamp, item.ttl)) {
      localStorage.removeItem(key);
      return null;
    }

    return item.value;
  } catch (error) {
    console.warn('[client-cache] Gagal membaca cache:', error);
    return null;
  }
};


export const clearAllClientCache = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.clear();
};