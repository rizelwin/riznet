'use client';

import { useEffect, useRef } from 'react';

export function AnimatedMarkdown({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    containerRef.current.innerHTML = html;

    if (prefersReducedMotion) {
      return;
    }

    const elements = containerRef.current.querySelectorAll(`
      h1, h2, h3, h4, h5, h6,
      p, ul, ol, blockquote, pre, 
      table, img, figure, figcaption, hr,
      .youtube-embed-wrapper
    `) as NodeListOf<HTMLElement>;

    elements.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px) scale(0.98)';
      el.style.filter = 'blur(8px)';
      
      el.style.willChange = 'opacity, transform, filter';
      
      el.style.transition = `
        opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.8s cubic-bezier(0.16, 1, 0.3, 1),
        filter 0.8s cubic-bezier(0.16, 1, 0.3, 1)
      `;
    });

    const listItems = containerRef.current.querySelectorAll('li') as NodeListOf<HTMLElement>;
    listItems.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.05}s`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
            el.style.filter = 'blur(0)';
            
            setTimeout(() => {
              el.style.willChange = 'auto';
            }, 1000);
            
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="article-content markdown-content text-foreground max-w-none"
    />
  );
}