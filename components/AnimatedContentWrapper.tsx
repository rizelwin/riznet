// components/AnimatedContentWrapper.tsx
'use client';

import { useEffect, useRef } from 'react';

interface AnimatedContentWrapperProps {
  children: React.ReactNode;
}

export function AnimatedContentWrapper({ children }: AnimatedContentWrapperProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(contentRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={contentRef}
      className="fade-in-up"
      style={{
        opacity: 0,
        transform: 'translateY(24px) scale(0.98)',
        transition: 'opacity 0.6s cubic-bezier(0.215, 0.61, 0.355, 1), transform 0.6s cubic-bezier(0.215, 0.61, 0.355, 1)',
      }}
    >
      {children}
    </div>
  );
}