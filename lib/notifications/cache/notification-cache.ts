import { CACHE_KEYS, CACHE_TTL } from '../constants';
import { Notification } from '@/types/notification';

interface CacheEntry<T> {
  data: T;
  expiry: number;
}

class NotificationCache {
  private memoryCache = new Map<string, CacheEntry<any>>();

  set<T>(key: string, data: T, ttlMs: number = CACHE_TTL): void {
    const expiry = Date.now() + ttlMs;
    this.memoryCache.set(key, { data, expiry });
    
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(key, JSON.stringify({ data, expiry }));
      } catch (e) {
        console.warn('Failed to cache to sessionStorage:', e);
      }
    }
  }

  get<T>(key: string): T | null {
    const memEntry = this.memoryCache.get(key);
    if (memEntry && memEntry.expiry > Date.now()) {
      return memEntry.data;
    }
    
    if (typeof window !== 'undefined') {
      try {
        const stored = sessionStorage.getItem(key);
        if (stored) {
          const parsed = JSON.parse(stored) as CacheEntry<T>;
          if (parsed.expiry > Date.now()) {
            this.memoryCache.set(key, parsed);
            return parsed.data;
          } else {
            sessionStorage.removeItem(key);
          }
        }
      } catch (e) {
        console.warn('Failed to read from sessionStorage:', e);
      }
    }
    
    return null;
  }

  invalidate(key: string): void {
    this.memoryCache.delete(key);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem(key);
      } catch (e) {
        console.warn('Failed to invalidate cache:', e);
      }
    }
  }

  invalidatePattern(pattern: string): void {
    const keysToDelete: string[] = [];
    
    this.memoryCache.forEach((_, key) => {
      if (key.includes(pattern)) {
        keysToDelete.push(key);
      }
    });
    
    keysToDelete.forEach(key => this.invalidate(key));
    
    if (typeof window !== 'undefined') {
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && key.includes(pattern)) {
          sessionStorage.removeItem(key);
        }
      }
    }
  }

  clear(): void {
    this.memoryCache.clear();
    if (typeof window !== 'undefined') {
      try {
        Object.keys(sessionStorage)
          .filter(key => key.startsWith('cache:notifications:'))
          .forEach(key => sessionStorage.removeItem(key));
      } catch (e) {
        console.warn('Failed to clear cache:', e);
      }
    }
  }
}

export const notificationCache = new NotificationCache();