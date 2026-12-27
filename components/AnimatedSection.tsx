// components/AnimatedSection.tsx
'use client';

import { useOnScreen } from '@/hooks/useOnScreen';
import { ReactNode, useRef } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  threshold?: number;
  delay?: number;
}

export function AnimatedSection({
  children,
  className = '',
  threshold = 0.1,
  delay = 0,
}: AnimatedSectionProps) {
  const [ref, visible] = useOnScreen({ threshold });

  return (
    <div
      ref={ref}
      className={`fade-in-up ${visible ? 'visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.98)',
      }}
    >
      {children}
    </div>
  );
}