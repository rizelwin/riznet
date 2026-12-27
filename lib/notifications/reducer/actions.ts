import { NotificationAction } from '@/types/notification';
import { NOTIFICATION_ACTIONS } from '../constants';

export const setNotifications = (notifications: any[]): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.SET_NOTIFICATIONS,
  payload: notifications,
});

export const addNotification = (notification: any): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.ADD_NOTIFICATION,
  payload: notification,
});

export const markAsRead = (id: string): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.MARK_AS_READ,
  payload: id,
});

export const markAllAsRead = (): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.MARK_ALL_AS_READ,
});

export const setLoading = (isLoading: boolean): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.SET_LOADING,
  payload: isLoading,
});

export const setError = (error: string | null): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.SET_ERROR,
  payload: error,
});

export const updateUnreadCount = (count: number): NotificationAction => ({
  type: NOTIFICATION_ACTIONS.UPDATE_UNREAD_COUNT,
  payload: count,
});