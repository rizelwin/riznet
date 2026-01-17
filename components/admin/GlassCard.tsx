// components/admin/GlassCard.tsx
'use client';

import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div
      className={`rounded-xl bg-gray-800/40 backdrop-blur-lg border border-gray-700/50 p-5 transition-all duration-300 hover:border-gray-600/50 ${className}`}
    >
      {children}
    </div>
  );
}