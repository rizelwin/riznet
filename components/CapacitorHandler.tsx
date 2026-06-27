'use client';

import { useEffect, useRef } from 'react';

export default function CapacitorHandler() {
  const handlersRef = useRef<any[]>([]);

  useEffect(() => {
    let isMounted = true;

    const initCapacitor = async () => {
      try {
        const isCapacitor = typeof window !== 'undefined' && 
                           (window as any).Capacitor?.isNativePlatform();
        
        if (!isCapacitor) {
          console.log('Not running in Capacitor, skipping initialization');
          return;
        }

        const { App } = await import('@capacitor/app');

        if (!isMounted) return;

        const backButtonHandler = await App.addListener('backButton', ({ canGoBack }) => {
          if (!canGoBack || window.location.pathname === '/') {
            App.exitApp();
          } else {
            window.history.back();
          }
        });

        if (!isMounted) {
          backButtonHandler.remove();
          return;
        }

        handlersRef.current.push(backButtonHandler);

        const appStateHandler = await App.addListener('appStateChange', ({ isActive }) => {
          console.log('App state changed. Is active?', isActive);
          
          if (isActive) {
            window.dispatchEvent(new Event('app-focused'));
          }
        });

        if (!isMounted) {
          appStateHandler.remove();
          return;
        }

        handlersRef.current.push(appStateHandler);

        const appUrlOpenHandler = await App.addListener('appUrlOpen', (data) => {
          console.log('App opened with URL:', data.url);
          
          const slug = data.url.split('.com').pop();
          if (slug) {
            window.location.href = slug;
          }
        });

        if (!isMounted) {
          appUrlOpenHandler.remove();
          return;
        }

        handlersRef.current.push(appUrlOpenHandler);

        console.log('Capacitor handlers initialized successfully');
      } catch (error) {
        console.error('Failed to initialize Capacitor:', error);
      }
    };

    initCapacitor();

    return () => {
      isMounted = false;
      
      handlersRef.current.forEach(handler => {
        if (handler && typeof handler.remove === 'function') {
          handler.remove();
        }
      });
      
      handlersRef.current = [];
    };
  }, []);

  return null;
}