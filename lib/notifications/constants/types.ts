export const NOTIFICATION_TYPES = {
  NEW_MESSAGE: 'new_message',
  SYSTEM_ALERT: 'system_alert',
  SERVICE_UPDATE: 'service_update',
  REVIEW_RECEIVED: 'review_received',
  PAYMENT_RECEIVED: 'payment_received',
  PROMO_AVAILABLE: 'promo_available',
} as const;

export const CACHE_KEYS = {
  NOTIFICATIONS_LIST: 'cache:notifications:list',
  UNREAD_COUNT: 'cache:notifications:unread_count',
  USER_PREFERENCES: 'cache:notifications:preferences',
} as const;

export const DEFAULT_LIMIT = 20;
export const CACHE_TTL = 30000;