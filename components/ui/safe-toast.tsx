'use client';

import { useEffect } from 'react';
import { toast as sonnerToast } from 'sonner';

declare global {
  interface Window {
    toast?: typeof sonnerToast;
  }
}

export function SafeToast() {
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.toast) {
      // Assign directly — no setTimeout
      window.toast = sonnerToast;
    }
  }, []);

  return null;
}