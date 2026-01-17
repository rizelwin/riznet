// app/components/FloatingAIButton.tsx
'use client';

import Link from 'next/link';

export default function FloatingAIButton() {
  return (
    <Link
      href="/help"
      aria-label="RIZ AI Help Center"
      className="floating-button z-[9999] flex size-14 items-center justify-center rounded-full glass text-emerald-500 hover:opacity-90 hover:scale-110 transition-all duration-300 shadow-xl"
      style={{
        position: 'fixed',
        right: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        left: 'auto',
        paddingRight: 'max(env(safe-area-inset-right), 1rem)',
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300"
      >
        <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor"/>
        <circle cx="7" cy="17" r="2" fill="currentColor"/>
        <circle cx="17" cy="17" r="2" fill="currentColor"/>
      </svg>
    </Link>
  );
}