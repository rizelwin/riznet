'use client';

import { motion } from 'framer-motion';
import { Facebook, Apple, Mail, Github } from 'lucide-react';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';

const handleSocialLogin = async (providerName: string) => {
  if (!['/login', '/signup'].includes(window.location.pathname)) {
    document.cookie = `oauth_redirect_to=${encodeURIComponent(window.location.pathname)}; path=/; max-age=300; secure; samesite=lax`;
  }

  const supabase = createClient();
  const providerMap: Record<string, 'google' | 'facebook' | 'apple' | 'github'> = {
    Google: 'google',
    Facebook: 'facebook',
    Apple: 'apple',
    GitHub: 'github',
  };

  const provider = providerMap[providerName];
  if (!provider) {
    toast.error('Unsupported provider', {
      description: `${providerName} login is not available.`,
    });
    return;
  }

  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) throw error;
  } catch (err: any) {
    toast.error('Login failed', {
      description: err.message || 'An unexpected error occurred.',
    });
  }
};

export default function SocialLogin() {
  const socialProviders = [
    { name: 'Google', icon: Mail, color: '#4285F4', textColor: 'text-white' },
    { name: 'Facebook', icon: Facebook, color: '#4267B2', textColor: 'text-white' },
    { name: 'Apple', icon: Apple, color: '#000000', textColor: 'text-white' },
    { name: 'GitHub', icon: Github, color: '#181717', textColor: 'text-white' },
  ];

  return (
    <div className="space-y-3">
      {socialProviders.map((provider) => {
        const IconComponent = provider.icon;
        return (
          <motion.button
            key={provider.name}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSocialLogin(provider.name)}
            className={`w-full flex items-center justify-center gap-3 p-3 rounded-lg font-medium transition-all duration-300 border ${
              provider.textColor
            }`}
            style={{
              backgroundColor: provider.color,
              borderColor: 'rgba(255,255,255,0.2)',
            }}
            type="button"
            aria-label={`Login with ${provider.name}`}
          >
            <IconComponent size={20} className="shrink-0"/>
            Continue with {provider.name}
          </motion.button>
        );
      })}
    </div>
  );
}