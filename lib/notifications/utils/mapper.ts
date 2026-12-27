import { Notification } from '@/types/notification';

export function mapDatabaseNotification(dbNotif: any): Notification {
  return {
    id: dbNotif.id,
    user_id: dbNotif.user_id,
    type: dbNotif.type,
    channel: dbNotif.channel,
    priority: dbNotif.priority,
    status: dbNotif.status,
    payload: dbNotif.payload,
    created_at: dbNotif.created_at,
    read_at: dbNotif.read_at,
  };
}

export function mapToDatabaseFormat(notification: Partial<Notification>): any {
  return {
    id: notification.id,
    user_id: notification.user_id,
    type: notification.type,
    channel: notification.channel,
    priority: notification.priority,
    status: notification.status,
    payload: notification.payload,
    created_at: notification.created_at,
    read_at: notification.read_at,
  };
}