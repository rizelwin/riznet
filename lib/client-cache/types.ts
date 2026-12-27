export interface CachedItem<T> {
  value: T;
  timestamp: number;
  ttl: number;
}                         