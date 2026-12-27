export const NOTIFICATION_PRIORITIES = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export type NotificationPriorityType = typeof NOTIFICATION_PRIORITIES[keyof typeof NOTIFICATION_PRIORITIES];