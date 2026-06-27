// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class names and resolves Tailwind CSS conflicts.
 * 
 * This utility merges clsx (for conditional classes) with tailwind-merge
 * (for resolving conflicting Tailwind classes like `px-2 px-4` → `px-4`).
 * 
 * @param inputs - Array of class values (strings, objects, arrays, etc.)
 * @returns Merged and conflict-resolved class string
 * 
 * @example
 * ```tsx
 * // Basic usage
 * cn("px-4 py-2", "px-6") // → "py-2 px-6"
 * 
 * // With conditional classes
 * cn("base-class", isActive && "active-class", {
 *   "disabled": isDisabled,
 *   "hover:bg-blue-500": !isDisabled
 * })
 * 
 *
 * cn(["class-a", "class-b"], variant === "primary" && "bg-blue-500")
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Creates a typed cn function with predefined base classes.
 * Useful for component variants.
 * 
 * @example
 * ```tsx
 * const buttonCn = createCn("px-4 py-2 rounded-lg font-medium");
 * buttonCn("bg-blue-500", "hover:bg-blue-600"); // → "px-4 py-2 rounded-lg font-medium bg-blue-500 hover:bg-blue-600"
 * ```
 */
export function createCn(...baseClasses: ClassValue[]) {
  return (...inputs: ClassValue[]): string => {
    return twMerge(clsx(baseClasses, ...inputs));
  };
}

/**
 * Formats a number as currency (Indonesian Rupiah).
 * 
 * @param value - Number to format
 * @param options - Intl.NumberFormat options
 * @returns Formatted currency string
 * 
 * @example
 * ```ts
 * formatCurrency(1500000)
 * formatCurrency(1500000, { style: "decimal" })
 * ```
 */
export function formatCurrency(
  value: number,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(value);
}

/**
 * Formats a number with thousand separators.
 * 
 * @example
 * ```ts
 * formatNumber(1234567)
 * formatNumber(1234.5)
 * ```
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

/**
 * Formats a date to Indonesian locale string.
 * 
 * @example
 * ```ts
 * formatDate(new Date())
 * formatDate(new Date(), { weekday: "long" })
 * ```
 */
export function formatDate(
  date: Date | string | number,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  }).format(d);
}

/**
 * Formats a relative time string
 * 
 * @example
 * ```ts
 * formatRelativeTime(Date.now() - 3600000)
 * ```
 */
export function formatRelativeTime(date: Date | string | number): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
  const now = Date.now();
  const diffMs = now - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "baru saja";
  if (diffMin < 60) return `${diffMin} menit yang lalu`;
  if (diffHour < 24) return `${diffHour} jam yang lalu`;
  if (diffDay < 7) return `${diffDay} hari yang lalu`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)} minggu yang lalu`;
  if (diffDay < 365) return `${Math.floor(diffDay / 30)} bulan yang lalu`;
  return `${Math.floor(diffDay / 365)} tahun yang lalu`;
}

/**
 * Truncates a string to a specified length with ellipsis.
 * 
 * @example
 * ```ts
 * truncate("Hello World", 5)
 * truncate("Hi", 10)
 * ```
 */
export function truncate(str: string, length: number, suffix = "..."): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + suffix;
}

/**
 * Generates a random ID string.
 * 
 * @example
 * ```ts
 * generateId()
 * generateId(16)
 * ```
 */
export function generateId(length = 10): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Sleeps for a specified duration
 * 
 * @example
 * ```ts
 * await sleep(1000);
 * ```
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Safely parses JSON with fallback value.
 * 
 * @example
 * ```ts
 * safeJsonParse('{"a":1}') // → { a: 1 }
 * safeJsonParse('invalid', { default: true }) // → { default: true }
 * ```
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * Debounces a function call.
 * 
 * @example
 * ```ts
 * const debouncedSearch = debounce((query: string) => {
 *   console.log("Searching:", query);
 * }, 300);
 * ```
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttles a function call.
 * 
 * @example
 * ```ts
 * const throttledScroll = throttle(() => {
 *   console.log("Scrolling");
 * }, 100);
 * ```
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Checks if code is running in browser environment.
 */
export const isBrowser = typeof window !== "undefined";

/**
 * Checks if code is running in development mode.
 */
export const isDev = process.env.NODE_ENV === "development";

/**
 * Checks if code is running in production mode.
 */
export const isProd = process.env.NODE_ENV === "production";

/**
 * Type-safe localStorage wrapper.
 */
export const storage = {
  get<T>(key: string, fallback: T): T {
    if (!isBrowser) return fallback;
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  
  set<T>(key: string, value: T): void {
    if (!isBrowser) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to save to localStorage: ${key}`, error);
    }
  },
  
  remove(key: string): void {
    if (!isBrowser) return;
    localStorage.removeItem(key);
  },
};

/**
 * Type-safe sessionStorage wrapper.
 */
export const session = {
  get<T>(key: string, fallback: T): T {
    if (!isBrowser) return fallback;
    try {
      const item = sessionStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  
  set<T>(key: string, value: T): void {
    if (!isBrowser) return;
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to save to sessionStorage: ${key}`, error);
    }
  },
  
  remove(key: string): void {
    if (!isBrowser) return;
    sessionStorage.removeItem(key);
  },
};

/**
 * Clamps a number between min and max values.
 * 
 * @example
 * ```ts
 * clamp(150, 0, 100) // → 100
 * clamp(-5, 0, 100) // → 0
 * clamp(50, 0, 100) // → 50
 * ```
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Returns a random integer between min and max (inclusive).
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Capitalizes the first letter of a string.
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Converts a string to slug format.
 * 
 * @example
 * ```ts
 * slugify("Hello World!")
 * ```
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}