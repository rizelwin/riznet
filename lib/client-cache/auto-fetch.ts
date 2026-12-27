/* eslint-disable no-console */
import { getCacheItem, setCacheItem } from '.';
import { MAX_CACHE_ITEM_SIZE } from './config';

const CACHEABLE_PATTERNS = [
  /^\/api\/articles\/?$/,
  /^\/api\/articles\/[^/]+$/,
  /^\/api\/reviews\/?$/,
  /^\/api\/services\/?$/,
  /^\/api\/support\/ai-chat\/?$/,
  /^\/api\/interactions\/?$/,
];

const MAX_RESPONSE_SIZE = MAX_CACHE_ITEM_SIZE;

const originalFetch = globalThis.fetch;

function safeBtoa(str: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'utf-8').toString('base64');
  }
  const utf8 = new TextEncoder().encode(str);
  const binaryString = utf8.reduce((acc, byte) => acc + String.fromCharCode(byte), '');
  return btoa(binaryString);
}

export function enableAutoFetchCache(): void {
  if (typeof window === 'undefined') return;
  if ((window as any).__autoCacheEnabled) return;

  (window as any).__autoCacheEnabled = true;

  globalThis.fetch = async (...args: Parameters<typeof fetch>): Promise<Response> => {
    const [input, init] = args;
    const url = input instanceof Request ? input.url : String(input);

    if (!url.startsWith(window.location.origin)) {
      return originalFetch(...args);
    }

    const isCacheable = CACHEABLE_PATTERNS.some((pattern) => pattern.test(url));
    if (!isCacheable) {
      return originalFetch(...args);
    }

    try {
      const method = init?.method || 'GET';
      const bodyStr = init?.body
        ? typeof init.body === 'string'
          ? init.body
          : JSON.stringify(init.body)
        : '';

      const cacheKey = `fetch:${safeBtoa(`${url}|${method}|${bodyStr}`)}`;

      const cached = getCacheItem<unknown>(cacheKey);
      if (cached !== null) {
        return new Response(JSON.stringify(cached), {
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const response = await originalFetch(...args);

      if (
        !response.ok ||
        !response.headers.get('content-type')?.includes('application/json')
      ) {
        return response;
      }

      const clone = response.clone();
      try {
        const json = await clone.json();
        const size = new Blob([JSON.stringify(json)]).size;

        if (size <= MAX_RESPONSE_SIZE) {
          let ttl = 30 * 60 * 1000;
          if (url.includes('/api/articles/')) ttl = 60 * 60 * 1000;
          if (url.includes('/api/support/ai-chat/')) ttl = 15 * 60 * 1000;
          if (url.includes('/api/interactions/')) ttl = 10 * 60 * 1000;

          setCacheItem(cacheKey, json, ttl);
        }
      } catch (parseError) {
        console.warn('Failed to parse response for caching:', parseError);
      }

      return response;
    } catch (error) {
      console.error('Auto-fetch cache error:', error);
      return originalFetch(...args);
    }
  };
}