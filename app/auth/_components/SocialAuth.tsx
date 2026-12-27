'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, AlertCircle, Shield, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

import { useSocialAuth, type OAuthProvider } from '@/hooks/useSocialAuth';
import { getOAuthErrorDetails } from '@/lib/utils/errors';

interface ProviderConfig {
  id: OAuthProvider;
  name: string;
  buttonClass: string;
  hoverClass: string;
  icon: React.ReactNode;
  description: string;
  badge?: string;
}

const PROVIDERS: ProviderConfig[] = [
  {
    id: 'google',
    name: 'Google',
    buttonClass: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200',
    hoverClass: 'hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-lg hover:shadow-gray-500/10',
    description: 'Login dengan akun Google Anda',
    badge: 'Popular',
    icon: (
      <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    buttonClass: 'bg-[#1877F2] text-white border border-[#1877F2]',
    hoverClass: 'hover:bg-[#166fe5] hover:shadow-lg hover:shadow-blue-500/30',
    description: 'Login dengan akun Facebook Anda',
    icon: (
      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    id: 'apple',
    name: 'Apple',
    buttonClass: 'bg-black dark:bg-gray-900 text-white border border-white/10',
    hoverClass: 'hover:bg-gray-900 dark:hover:bg-black hover:shadow-lg hover:shadow-black/20',
    description: 'Login dengan Apple ID Anda',
    icon: (
      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    buttonClass: 'bg-gray-900 dark:bg-gray-800 text-white border border-gray-700',
    hoverClass: 'hover:bg-gray-800 dark:hover:bg-gray-700 hover:shadow-lg hover:shadow-gray-900/20',
    description: 'Login dengan akun GitHub Anda',
    badge: 'Developer',
    icon: (
      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
];

export function SocialAuth() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signInWithSocial, loading, error, clearError, isNative } = useSocialAuth();
  
  const [retryCount, setRetryCount] = useState(0);
  const retryCountRef = useRef(0);
  const mountedRef = useRef(true);

  const nextRoute = useMemo(() => {
    return searchParams.get('next') || '/dashboard';
  }, [searchParams]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        if (mountedRef.current) clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  const handleAuth = async (provider: OAuthProvider) => {
    clearError();

    const result = await signInWithSocial(provider);

    if (!result.success) {
      const errorDetails = getOAuthErrorDetails(result.error);

      toast.error(errorDetails.title, {
        description: errorDetails.description,
        duration: 5000,
        action: errorDetails.shouldRetry && retryCountRef.current < 3 ? {
          label: 'Coba Lagi',
          onClick: () => handleAuth(provider),
        } : undefined,
      });

      retryCountRef.current += 1;
      setRetryCount(retryCountRef.current);

      if (retryCountRef.current >= 3) {
        toast.warning('Terlalu banyak percobaan', {
          description: 'Silakan tunggu beberapa saat sebelum mencoba lagi',
          duration: 5000,
        });
      }
    } else {
      retryCountRef.current = 0;
      setRetryCount(0);

      if (!isNative) {
        toast.success('Login berhasil!', {
          description: 'Mengalihkan...',
          duration: 2000,
        });
      }
    }
  };

  const isDisabled = loading !== null;

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.2 }}
            className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <p className="font-medium text-red-900 dark:text-red-200">Login Error</p>
              <p className="text-red-700 dark:text-red-300 text-xs mt-0.5">{error}</p>
            </div>
            <button
              onClick={clearError}
              className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
              aria-label="Close error"
            >
              <span className="sr-only">Close</span>
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {isNative && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg flex items-start gap-2">
          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1 text-sm">
            <p className="font-medium text-blue-900 dark:text-blue-200">Native App Mode</p>
            <p className="text-blue-700 dark:text-blue-300 text-xs mt-0.5">
              Browser akan terbuka untuk menyelesaikan login
            </p>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {PROVIDERS.map((provider, index) => (
          <motion.button
            key={provider.id}
            type="button"
            onClick={() => handleAuth(provider.id)}
            disabled={isDisabled}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.2 }}
            whileHover={{ scale: isDisabled ? 1 : 1.01 }}
            whileTap={{ scale: isDisabled ? 1 : 0.99 }}
            className={`w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 focus:ring-offset-2 dark:focus:ring-offset-gray-900 relative overflow-hidden ${provider.buttonClass} ${provider.hoverClass}`}
            aria-label={`Continue with ${provider.name}`}
            aria-busy={loading === provider.id}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative flex items-center justify-center gap-3 w-full">
              {loading === provider.id ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  <span className="text-sm font-medium">
                    Connecting to {provider.name}...
                  </span>
                </>
              ) : (
                <>
                  <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    {provider.icon}
                  </div>
                  <div className="flex-1 flex items-center justify-center gap-2">
                    <span className="text-sm font-medium group-hover:opacity-90 transition-opacity">
                      Continue with {provider.name}
                    </span>
                    
                  </div>
                </>
              )}
            </div>
          </motion.button>
        ))}
      </div>


      <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
        By continuing, you agree to our{' '}
        <a
          href="/terms"
          className="underline hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 rounded transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Terms of Service
        </a>
        {' '}and{' '}
        <a
          href="/privacy"
          className="underline hover:text-gray-700 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 rounded transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
        </a>
      </p>

      {process.env.NODE_ENV === 'development' && retryCount > 0 && (
        <div className="flex items-center justify-center gap-2 text-xs text-orange-600 dark:text-orange-400 mt-2">
          <AlertCircle className="w-3 h-3" />
          <span>Retry attempts: {retryCount}/3</span>
        </div>
      )}
    </div>
  );
}

export default SocialAuth;