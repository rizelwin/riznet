// components/MainContentWrapper.tsx
'use client';

import { useOnScreen } from '@/hooks/useOnScreen';
import { ReactNode, useEffect, useRef } from 'react';

interface MainContentWrapperProps {
  children: ReactNode;
}

export function MainContentWrapper({ children }: MainContentWrapperProps) {
  const [ref, visible] = useOnScreen({ threshold: 0.1 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (visible && !hasAnimated.current) {
      hasAnimated.current = true;
    }
  }, [visible]);

  return (
    <main
      ref={ref}
      className={`fade-in-up ${hasAnimated.current ? 'visible' : ''}`}
    >
      {children}
    </main>
  );
}