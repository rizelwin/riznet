"use client";

import { useEffect, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { useDeepLinkAuth } from '@/hooks/useDeepLinkAuth';

export default function CapacitorHandler() {
  const handlersRef = useRef<any[]>([]);
  
  useDeepLinkAuth();

  useEffect(() => {
    let isMounted = true;

    const initCapacitor = async () => {
      try {
        if (!Capacitor.isNativePlatform()) return;

        const { App } = await import('@capacitor/app');
        if (!isMounted) return;

        const backButtonHandler = await App.addListener('backButton', ({ canGoBack }) => {
          if (!canGoBack || window.location.pathname === '/') {
            App.exitApp();
          } else {
            window.history.back();
          }
        });
        if (isMounted) handlersRef.current.push(backButtonHandler);

        const appStateHandler = await App.addListener('appStateChange', ({ isActive }) => {
          if (isActive) window.dispatchEvent(new Event('app-focused'));
        });
        if (isMounted) handlersRef.current.push(appStateHandler);

        
      } catch (error) {
        console.error('Failed to initialize Capacitor:', error);
      }
    };

    initCapacitor();

    return () => {
      isMounted = false;
      handlersRef.current.forEach(handler => {
        if (handler && typeof handler.remove === 'function') handler.remove();
      });
      handlersRef.current = [];
    };
  }, []);

  return null;
}