export type NotificationChannel = 'in_app' | 'email' | 'push' | 'sms';
export type NotificationPriority = 'low' | 'normal' | 'high' | 'urgent';
export type NotificationStatus = 'pending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface NotificationPayload {
  title: string;
  body: string;
  icon?: string;
  image?: string;
  actionUrl?: string;
  data?: Record<string, any>;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  channel: NotificationChannel;
  priority: NotificationPriority;
  status: NotificationStatus;
  payload: NotificationPayload;
  created_at: string;
  read_at?: string | null;
}

export interface NotificationFilter {
  userId?: string;
  status?: NotificationStatus;
  channel?: NotificationChannel;
  limit?: number;
  offset?: number;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
}

export type NotificationAction =
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_AS_READ'; payload: string }
  | { type: 'MARK_ALL_AS_READ' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'UPDATE_UNREAD_COUNT'; payload: number };