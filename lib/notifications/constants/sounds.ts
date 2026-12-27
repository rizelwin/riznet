export const NOTIFICATION_SOUNDS = {
  DEFAULT: '/sounds/notification-default.mp3',
  MESSAGE: '/sounds/notification-message.mp3',
  ALERT: '/sounds/notification-alert.mp3',
  SUCCESS: '/sounds/notification-success.mp3',
} as const;

export type NotificationSoundType = keyof typeof NOTIFICATION_SOUNDS;