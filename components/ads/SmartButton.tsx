// components/ads/SmartButton.tsx
'use client';

import { ADSTERRA_CONFIG } from '@/lib/ads-config';

interface SmartButtonProps {
  text: string;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'whatsapp' | 'download';
  className?: string;
  originalLink?: string;
}

export default function SmartButton({
  text,
  icon,
  variant = 'primary',
  className = '',
  originalLink,
}: SmartButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'whatsapp':
        return 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white';
      case 'download':
        return 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white';
      case 'secondary':
        return 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white';
      default:
        return 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white';
    }
  };

  const handleClick = () => {
    if (typeof window !== 'undefined') {
      window.open(ADSTERRA_CONFIG.SMARTLINK_URL, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        inline-flex items-center justify-center gap-2 
        px-8 py-4 rounded-xl font-semibold 
        transition-all duration-300 
        shadow-lg hover:shadow-xl 
        hover:scale-105 active:scale-95
        ${getVariantClasses()}
        ${className}
      `}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      <span>{text}</span>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
      </svg>
    </button>
  );
}