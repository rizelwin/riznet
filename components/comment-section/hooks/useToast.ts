//components/comment-section/hooks/useToast.ts
'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { Toast, ToastType } from '../types';
import { generateId } from '../utils';

interface UseToastReturn {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType, duration?: number) => void;
  removeToast: (id: string) => void;
}

export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType = 'info', duration = 3000) => {
      if (!mountedRef.current) return;

      setToasts((prev) => {
        const isDuplicate = prev.some(
          (t) => t.message === message && t.type === type
        );
        if (isDuplicate) return prev;

        const id = generateId();
        const timer = setTimeout(() => {
          if (mountedRef.current) {
            setToasts((current) => current.filter((t) => t.id !== id));
          }
          timersRef.current.delete(id);
        }, duration);

        timersRef.current.set(id, timer);
        return [...prev, { id, type, message, duration }];
      });
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    if (!mountedRef.current) return;

    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}