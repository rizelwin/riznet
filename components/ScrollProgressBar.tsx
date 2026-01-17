'use client';

import { useEffect, useState } from 'react';

export default function ScrollProgressBar() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      const percent = (scrollY / (documentHeight - windowHeight)) * 100;
      setScrollPercent(Math.min(percent, 100));
      
      // Show bar when scrolling, hide after delay
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), 500);
      
      return () => clearTimeout(timer);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="scrollProgressBar"
      className="fixed top-0 left-0 h-1 z-50 transition-all duration-100"
      style={{
        width: `${scrollPercent}%`,
        background: 'linear-gradient(90deg, oklch(var(--color-primary)), oklch(var(--color-chart-5)), oklch(var(--color-accent)))',
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
}