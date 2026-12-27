'use client';

import { memo } from 'react';
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import type { Toast } from './types';

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

const toastIcons = {
  success: <CheckCircle2 size={18} className="shrink-0 mt-0.5" />,
  error: <AlertCircle size={18} className="shrink-0 mt-0.5" />,
  warning: <AlertTriangle size={18} className="shrink-0 mt-0.5" />,
  info: <Info size={18} className="shrink-0 mt-0.5" />,
};

const toastStyles = {
  success: 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
  error: 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
  warning: 'bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800',
  info: 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
};

export const ToastContainer = memo(function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div 
      className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
      role="region"
      aria-label="Notifikasi"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            pointer-events-auto p-4 rounded-lg shadow-lg text-sm 
            flex items-start gap-3 min-w-[280px] border animate-in slide-in-from-right-full duration-300
            ${toastStyles[toast.type]}
          `}
          role="alert"
        >
          {toastIcons[toast.type]}
          
          <span className="flex-1 leading-relaxed">{toast.message}</span>
          
          <button
            onClick={() => onRemove(toast.id)}
            className="text-current opacity-60 hover:opacity-100 transition-opacity shrink-0 -mt-1 -mr-1 p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Tutup notifikasi"
          >
            <X size={14} />
          </button>

          <div 
            className="absolute bottom-0 left-0 h-0.5 bg-current opacity-20 w-full origin-left animate-shrink-width" 
            style={{ animationDuration: `${toast.duration || 5000}ms` }} 
          />
        </div>
      ))}
    </div>
  );
});