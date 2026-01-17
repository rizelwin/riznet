// components/AnimatedMarkdown.tsx
'use client';

import { useEffect, useRef } from 'react';

export function AnimatedMarkdown({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      containerRef.current.innerHTML = html;
      return;
    }


    containerRef.current.innerHTML = html;

    const elements = containerRef.current.querySelectorAll(`
      h1, h2, h3, h4, h5, h6,
      p, ul, ol, li,
      blockquote, pre, code,
      table, img, figure, figcaption
    `) as NodeListOf<HTMLElement>;


    elements.forEach((el) => {
      el.classList.add('opacity-0', 'translate-y-4');
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });


    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.remove('opacity-0', 'translate-y-4');
            (entry.target as HTMLElement).classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1,
      }
    );

 
    elements.forEach((el) => {
      if (el.classList.contains('opacity-0')) {
        observer.observe(el);
      }
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="article-content markdown-content italic text-foreground max-w-none"
    />
  );
}