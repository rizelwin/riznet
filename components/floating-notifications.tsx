'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNotification } from '@/hooks/useNotification';
import type { Notification } from '@/types/notification';

interface FloatingNotificationProps {
  notification: Notification;
  onClose: () => void;
  onClick: () => void;
}

function FloatingNotificationItem({ notification, onClose, onClick }: FloatingNotificationProps) {
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isHovered) {
        onClose();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [isHovered, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 400, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 400, scale: 0.9 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'fixed bottom-4 right-4 w-80 max-w-[calc(100vw-2rem)] p-4 rounded-xl shadow-2xl cursor-pointer z-50',
        'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800',
        notification.priority === 'urgent' && 'border-l-4 border-l-red-500',
        notification.priority === 'high' && 'border-l-4 border-l-orange-500',
        notification.priority === 'normal' && 'border-l-4 border-l-blue-500',
        notification.priority === 'low' && 'border-l-4 border-l-green-500'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center',
            notification.priority === 'urgent' && 'bg-red-500/10 text-red-500',
            notification.priority === 'high' && 'bg-orange-500/10 text-orange-500',
            notification.priority === 'normal' && 'bg-blue-500/10 text-blue-500',
            notification.priority === 'low' && 'bg-green-500/10 text-green-500'
          )}>
            <Bell className="w-5 h-5" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">
            {notification.payload.title}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
            {notification.payload.body}
          </p>
          <p className="text-xs text-slate-400 mt-2">
            {new Date(notification.created_at).toLocaleTimeString()}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="flex-shrink-0 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </motion.div>
  );
}

interface FloatingNotificationButtonProps {
  count: number;
  onClick: () => void;
}

function FloatingNotificationButton({ count, onClick }: FloatingNotificationButtonProps) {
  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'fixed bottom-4 right-4 p-4 rounded-full shadow-2xl z-40',
        'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700',
        'text-white transition-all duration-300'
      )}
    >
      <MessageCircle className="w-6 h-6" />
      {count > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
        >
          {count > 99 ? '99+' : count}
        </motion.span>
      )}
    </motion.button>
  );
}

export function FloatingNotifications() {
  const { notifications, unreadCount, markAsRead } = useNotification();
  const [activeNotifications, setActiveNotifications] = useState<Notification[]>([]);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (notifications.length > 0) {
      const newNotifs = notifications.filter(n => n.status !== 'read');
      setActiveNotifications(newNotifs.slice(0, 3));
      
      setShowButton(unreadCount > 0);
    }
  }, [notifications, unreadCount]);

  const handleCloseNotification = useCallback((id: string) => {
    setActiveNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const handleClickNotification = useCallback(async (notification: Notification) => {
    await markAsRead(notification.id);
    
    if (notification.payload.actionUrl) {
      window.location.href = notification.payload.actionUrl;
    }
    
    setActiveNotifications(prev => prev.filter(n => n.id !== notification.id));
  }, [markAsRead]);

  return (
    <>
      <AnimatePresence>
        {activeNotifications.map((notification, index) => (
          <FloatingNotificationItem
            key={notification.id}
            notification={notification}
            onClose={() => handleCloseNotification(notification.id)}
            onClick={() => handleClickNotification(notification)}
          />
        ))}
      </AnimatePresence>

      {showButton && (
        <FloatingNotificationButton
          count={unreadCount}
          onClick={() => {
            window.location.href = '/dashboard/notifications';
          }}
        />
      )}
    </>
  );
}