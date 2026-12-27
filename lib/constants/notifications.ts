export const NOTIFICATION_TYPES = {
  // Order notifications
  ORDER_CREATED: 'order_created',
  ORDER_PAID: 'order_paid',
  ORDER_FAILED: 'order_failed',
  ORDER_CANCELLED: 'order_cancelled',
  ORDER_REFUNDED: 'order_refunded',
  
  // Subscription notifications
  SUBSCRIPTION_ACTIVATED: 'subscription_activated',
  SUBSCRIPTION_EXPIRING: 'subscription_expiring',
  SUBSCRIPTION_EXPIRED: 'subscription_expired',
  SUBSCRIPTION_RENEWED: 'subscription_renewed',
  SUBSCRIPTION_CANCELLED: 'subscription_cancelled',
  
  // Payment notifications
  PAYMENT_SUCCESS: 'payment_success',
  PAYMENT_FAILED: 'payment_failed',
  PAYMENT_PENDING: 'payment_pending',
  INVOICE_GENERATED: 'invoice_generated',
  
  // System notifications
  SYSTEM_MAINTENANCE: 'system_maintenance',
  SYSTEM_UPDATE: 'system_update',
  SYSTEM_ALERT: 'system_alert',
  
  // User notifications
  WELCOME: 'welcome',
  EMAIL_VERIFIED: 'email_verified',
  PASSWORD_CHANGED: 'password_changed',
  LOGIN_ATTEMPT: 'login_attempt',
  SUSPICIOUS_ACTIVITY: 'suspicious_activity',
  
  // Support notifications
  TICKET_CREATED: 'ticket_created',
  TICKET_UPDATED: 'ticket_updated',
  TICKET_RESOLVED: 'ticket_resolved',
  TICKET_CLOSED: 'ticket_closed',
  
  // Marketing notifications
  PROMO_AVAILABLE: 'promo_available',
  NEW_FEATURE: 'new_feature',
  NEWSLETTER: 'newsletter',
} as const;

export const NOTIFICATION_PRIORITIES = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export const NOTIFICATION_CHANNELS = {
  IN_APP: 'in_app',
  EMAIL: 'email',
  SMS: 'sms',
  WHATSAPP: 'whatsapp',
  PUSH: 'push',
} as const;

export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];
export type NotificationPriority = typeof NOTIFICATION_PRIORITIES[keyof typeof NOTIFICATION_PRIORITIES];
export type NotificationChannel = typeof NOTIFICATION_CHANNELS[keyof typeof NOTIFICATION_CHANNELS];

export const NOTIFICATION_ICONS: Record<NotificationType, string> = {
  order_created: '📦',
  order_paid: '✅',
  order_failed: '❌',
  order_cancelled: '🚫',
  order_refunded: '💰',
  subscription_activated: '🎉',
  subscription_expiring: '⏰',
  subscription_expired: '⚠️',
  subscription_renewed: '🔄',
  subscription_cancelled: '❌',
  payment_success: '💳',
  payment_failed: '💔',
  payment_pending: '⏳',
  invoice_generated: '📄',
  system_maintenance: '🔧',
  system_update: '🆕',
  system_alert: '🚨',
  welcome: '👋',
  email_verified: '✉️',
  password_changed: '🔐',
  login_attempt: '🔑',
  suspicious_activity: '🛡️',
  ticket_created: '🎫',
  ticket_updated: '📝',
  ticket_resolved: '✅',
  ticket_closed: '🔒',
  promo_available: '🎁',
  new_feature: '✨',
  newsletter: '📰',
};

export const NOTIFICATION_COLORS: Record<NotificationPriority, string> = {
  low: 'text-gray-500',
  normal: 'text-blue-500',
  high: 'text-orange-500',
  urgent: 'text-red-500',
};
