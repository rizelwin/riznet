'use client';

import Link from 'next/link';

function RizNetAIIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aiGradientFloat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="url(#aiGradientFloat)" 
        strokeWidth="1.5"
        className="opacity-30"
      />

      <path 
        d="M12 6C9.5 6 7.5 7.5 7.5 9.5C7.5 10.5 8 11.3 8.7 11.8C8.3 12.3 8 13 8 13.8C8 15.5 9.5 17 11.3 17H12.7C14.5 17 16 15.5 16 13.8C16 13 15.7 12.3 15.3 11.8C16 11.3 16.5 10.5 16.5 9.5C16.5 7.5 14.5 6 12 6Z" 
        fill="url(#aiGradientFloat)"
        className="animate-pulse"
        style={{ animationDuration: '3s' }}
      />
      
      <circle cx="10" cy="9" r="0.8" fill="white" />
      <circle cx="14" cy="9" r="0.8" fill="white" />
      <circle cx="12" cy="11" r="0.8" fill="white" />
      <circle cx="10" cy="13" r="0.8" fill="white" />
      <circle cx="14" cy="13" r="0.8" fill="white" />
      

      <line x1="10" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="14" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="12" y1="11" x2="10" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="12" y1="11" x2="14" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6" />

      <path 
        d="M18 5L18.5 6.5L20 7L18.5 7.5L18 9L17.5 7.5L16 7L17.5 6.5L18 5Z" 
        fill="url(#aiGradientFloat)"
        className="animate-ping"
        style={{ animationDuration: '2s' }}
      />
      <path 
        d="M5 16L5.3 17L6.3 17.3L5.3 17.6L5 18.6L4.7 17.6L3.7 17.3L4.7 17L5 16Z" 
        fill="url(#aiGradientFloat)"
        className="animate-ping"
        style={{ animationDuration: '2.5s' }}
      />
    </svg>
  );
}

export default function FloatingAIButton() {
  return (
    <Link
      href="/help"
      aria-label="RIZ AI Help Center"
      className="floating-button z-[9999] flex size-14 items-center justify-center rounded-full glass hover:opacity-90 hover:scale-110 transition-all duration-300 shadow-xl group relative"
      style={{
        position: 'fixed',
        right: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        left: 'auto',
        paddingRight: 'max(env(safe-area-inset-right), 1rem)',
      }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300 animate-pulse" style={{ animationDuration: '3s' }}></div>
      
      <div className="relative z-10">
        <RizNetAIIcon className="w-7 h-7 transition-transform duration-300 group-hover:rotate-12" />
      </div>

      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-xs font-semibold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-lg">
        AI Support
        <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-blue-600"></div>
      </div>
    </Link>
  );
}