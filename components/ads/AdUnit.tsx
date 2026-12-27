// components/ads/AdUnit.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ADSTERRA_CONFIG, type AdUnitConfig } from '@/lib/ads-config';

interface AdUnitProps {
  type: keyof typeof ADSTERRA_CONFIG.UNITS;
  className?: string;
}

export default function AdUnit({ type, className = '' }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const config: AdUnitConfig = ADSTERRA_CONFIG.UNITS[type];

  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    const container = containerRef.current;
    while (container.firstChild) container.removeChild(container.firstChild);

    setTimeout(() => {
      if (!containerRef.current) return;

      window.atOptions = {
        key: config.key,
        format: config.isNative ? 'native' : 'iframe',
        height: config.height ?? 0, 
        width: config.width,
        params: {}
      };

      if (config.isNative && config.containerId) {
        const nativeDiv = document.createElement('div');
        nativeDiv.id = config.containerId;
        nativeDiv.style.width = '100%';
        nativeDiv.style.maxWidth = `${config.width}px`;
        container.appendChild(nativeDiv);
      }

      const script = document.createElement('script');
      script.src = config.invokeUrl;
      script.async = true;
      
      script.onerror = () => {
        if (containerRef.current) {
          containerRef.current.innerHTML = '<div class="p-4 text-center text-xs text-gray-500 border border-dashed rounded-lg">Advertisement Unavailable</div>';
        }
      };

      container.appendChild(script);
    }, 0);

    return () => {
      if (containerRef.current) containerRef.current.innerHTML = '';
      delete window.atOptions; 
    };
  }, [isVisible, type, config]);

  const minHeight = config.isNative ? 'auto' : `${config.height ?? 250}px`;
  const maxWidth = config.isNative ? '100%' : `${config.width}px`;

  return (
    <div 
      ref={containerRef}
      className={`ad-unit-wrapper flex justify-center items-center overflow-hidden relative w-full ${className}`}
      style={{ 
        minHeight, 
        maxWidth,
        backgroundColor: isVisible ? 'transparent' : 'rgba(0,0,0,0.02)' 
      }}
      aria-label="Advertisement"
    >
      {!isVisible && (
        <div 
          className="animate-pulse bg-gray-100 dark:bg-gray-800 rounded absolute inset-0"
          style={{ width: '100%', height: minHeight }}
        />
      )}
    </div>
  );
}