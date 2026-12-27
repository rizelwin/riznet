export const NOTIFICATION_CHANNELS = {
  IN_APP: 'in_app',
  EMAIL: 'email',
  PUSH: 'push',
  SMS: 'sms',
} as const;

export type NotificationChannelType = typeof NOTIFICATION_CHANNELS[keyof typeof NOTIFICATION_CHANNELS];