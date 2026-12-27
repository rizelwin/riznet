import { ERROR_MESSAGES, TOXIC_PREVIEW_WORDS } from './constants';

/**
 * Sanitizes HTML input to prevent XSS by escaping HTML tags.
 */
export function sanitizeHtml(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

/**
 * Formats a date string into a relative time string in Indonesian.
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Baru saja';
  if (diffMin < 60) return `${diffMin} menit lalu`;
  if (diffHour < 24) return `${diffHour} jam lalu`;
  if (diffDay < 7) return `${diffDay} hari lalu`;
  
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Generates a unique ID based on timestamp and random string.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Checks if an error is a network-related fetch error.
 */
export function isNetworkError(error: unknown): boolean {
  return error instanceof TypeError && error.message.includes('fetch');
}

/**
 * Maps an error object to a user-friendly error message.
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (isNetworkError(error)) return ERROR_MESSAGES.NETWORK_ERROR;
    if (error.message.includes('429')) return ERROR_MESSAGES.RATE_LIMITED;
    if (error.message.includes('401')) return ERROR_MESSAGES.UNAUTHORIZED;
    return error.message || ERROR_MESSAGES.UNKNOWN;
  }
  return ERROR_MESSAGES.UNKNOWN;
}

/**
 * Client-side rate limiter to prevent spamming API requests.
 */
export class RateLimiter {
  private requests: number[] = [];
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  canMakeRequest(): boolean {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.windowMs);
    return this.requests.length < this.maxRequests;
  }

  recordRequest(): void {
    this.requests.push(Date.now());
  }

  getRemainingRequests(): number {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.windowMs);
    return Math.max(0, this.maxRequests - this.requests.length);
  }
}

/**
 * Fetches data with exponential backoff retry logic.
 */
export async function fetchWithRetry<T>(
  url: string,
  options: RequestInit,
  retries = 3,
  delay = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      lastError = error as Error;
      
      if (i < retries - 1 && !String(error).includes('429')) {
        await new Promise((resolve) => 
          setTimeout(resolve, delay * Math.pow(2, i))
        );
      }
    }
  }

  throw lastError || new Error(ERROR_MESSAGES.UNKNOWN);
}

/**
 * Cleans and normalizes a URL slug.
 */
export function cleanSlug(slug: string): string {
  return slug
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0]
    .replace(/\.(mdx?|html?)$/i, '');
}

/**
 * Checks if the content contains any toxic words defined in constants.
 * Returns an array of matched toxic words.
 */
export function checkToxicWords(content: string): string[] {
  const lowerContent = content.toLowerCase();
  return TOXIC_PREVIEW_WORDS.filter((word) =>
    new RegExp(`\\b${word}\\b`, 'i').test(lowerContent)
  );
}