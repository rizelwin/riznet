'use client';

import { useNotification } from './useNotification';
import { useNotificationController } from './useNotificationController';

export function useNotifications() {
  const notificationData = useNotification();
  const controller = useNotificationController();

  return {
    ...notificationData,
    ...controller,
  };
}