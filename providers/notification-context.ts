// providers/notification-context.ts
"use client";

import { createContext, useContext } from "react";

export interface NotificationContextType {
  isInitialized: boolean;
}

export const NotificationContext = createContext<NotificationContextType>({
  isInitialized: false,
});

/**
 * @throws
 */
export function useNotification(): NotificationContextType {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
}