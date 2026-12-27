'use client';

import { useEffect, useReducer } from 'react';
import { notificationService } from '@/lib/notifications/services';
import { getNotificationRealtime } from '@/lib/notifications/realtime'; 
import { notificationReducer } from '@/lib/notifications/reducer';
import { initialState } from '@/lib/notifications/reducer/state';
import { 
  setNotifications, 
  addNotification, 
  markAsRead as markAsReadAction, 
  markAllAsRead as markAllAsReadAction,
  setLoading, 
  setError,
  updateUnreadCount
} from '@/lib/notifications/reducer/actions';
import { useAuth } from './useAuth';

export function useNotification() {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  useEffect(() => {
    if (!user?.id) return;

    let isMounted = true;

    const loadNotifications = async () => {
      dispatch(setLoading(true));
      try {
        await notificationService.init(user.id);
        if (!isMounted) return;

        const notifications = await notificationService.fetchNotifications({ userId: user.id });
        if (!isMounted) return;
        
        dispatch(setNotifications(notifications)); 

        const unreadCount = await notificationService.fetchUnreadCount();
        if (isMounted) {
          dispatch(updateUnreadCount(unreadCount));
        }
      } catch (error) {
        if (isMounted) {
          dispatch(setError('Failed to load notifications'));
        }
        console.error('Failed to load notifications:', error);
      } finally {
        if (isMounted) {
          dispatch(setLoading(false));
        }
      }
    };

    loadNotifications();

    const realtime = getNotificationRealtime();
    const unsubscribe = realtime?.onNotification((newNotif) => {
      dispatch(addNotification(newNotif));
    });

    return () => {
      isMounted = false;
      unsubscribe?.();
      notificationService.destroy();
    };
  }, [user?.id]);

  const markAsRead = async (id: string) => {
    try {
      await notificationService.markAsRead(id);
      dispatch(markAsReadAction(id));
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead();
      dispatch(markAllAsReadAction());
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  return {
    notifications: state.notifications,
    unreadCount: state.unreadCount,
    isLoading: state.isLoading,
    error: state.error,
    markAsRead,
    markAllAsRead,
  };
}