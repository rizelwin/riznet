
'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface AnimatedContentWrapperProps {
  children: ReactNode;
}

export function AnimatedContentWrapper({
  children,
}: AnimatedContentWrapperProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = contentRef.current;

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    setIsVisible(true);
  }, []);

  return (
    <div
      ref={contentRef}
      className="w-full min-w-0"
      data-content-ready={isVisible}
    >
      {children}
    </div>
  );
}
