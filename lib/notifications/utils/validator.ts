import { NotificationPayload, NotificationChannel, NotificationPriority } from '@/types/notification';

export function validateNotificationPayload(payload: any): payload is NotificationPayload {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    typeof payload.title === 'string' &&
    typeof payload.body === 'string' &&
    payload.title.length > 0 &&
    payload.body.length > 0
  );
}

export function validateChannel(channel: string): channel is NotificationChannel {
  return ['in_app', 'email', 'push', 'sms'].includes(channel);
}

export function validatePriority(priority: string): priority is NotificationPriority {
  return ['low', 'normal', 'high', 'urgent'].includes(priority);
}

export function validateNotification(notification: any): boolean {
  return (
    notification &&
    typeof notification.id === 'string' &&
    typeof notification.user_id === 'string' &&
    typeof notification.type === 'string' &&
    validateChannel(notification.channel) &&
    validatePriority(notification.priority) &&
    validateNotificationPayload(notification.payload)
  );
}