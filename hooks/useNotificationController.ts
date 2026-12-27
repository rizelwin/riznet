'use client';

import { useCallback } from 'react';
import { notificationService } from '@/lib/notifications/services';

export function useNotificationController() {
  const markAsRead = useCallback(async (id: string) => {
    await notificationService.markAsRead(id);
  }, []);

  const markAllAsRead = useCallback(async () => {
    await notificationService.markAllAsRead();
  }, []);

  const refresh = useCallback(async () => {
    await notificationService.fetchUnreadCount();
  }, []);

  const deleteNotification = useCallback(async (id: string) => {
    console.log('Delete notification:', id);
  }, []);

  return {
    markAsRead,
    markAllAsRead,
    refresh,
    deleteNotification,
  };
}