// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-right': 'env(safe-area-inset-right)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
      },
      boxShadow: {
        'primary-glow': '0 2px 6px oklch(var(--color-primary) / 0.15), 0 4px 12px oklch(var(--color-primary) / 0.1)',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
      },
      colors: {
        background: 'hsl(var(--color-background))',
        foreground: 'hsl(var(--color-foreground))',
        card: {
          DEFAULT: 'hsl(var(--color-card))',
          foreground: 'hsl(var(--color-card-foreground))',
        },
        border: 'hsl(var(--color-border))',
        input: 'hsl(var(--color-input))',
        muted: {
          DEFAULT: 'hsl(var(--color-muted))',
          foreground: 'hsl(var(--color-muted-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--color-primary))',
          foreground: 'hsl(var(--color-primary-foreground))',
        },
        secondary: 'hsl(var(--color-secondary))',
        accent: 'hsl(var(--color-accent))',
        destructive: 'hsl(var(--color-destructive))',
      },
      borderRadius: {
        lg: 'var(--radius-lg, 0.5rem)',
        md: 'var(--radius-md, 0.375rem)',
        sm: 'var(--radius-sm, 0.25rem)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'wa-float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        'like-bounce': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
        'like-pulse': {
          '0%': { textShadow: '0 0 0 rgba(239, 68, 68, 0.7)' },
          '70%': { textShadow: '0 0 12px rgba(239, 68, 68, 0.9)' },
          '100%': { textShadow: '0 0 0 rgba(239, 68, 68, 0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.23,1,0.32,1) forwards',
        'slide-in': 'slide-in 0.4s cubic-bezier(0.23,1,0.32,1)',
        'wa-float': 'wa-float 3s ease-in-out infinite',
        'like-bounce': 'like-bounce 0.4s ease-in-out',
        'like-pulse': 'like-pulse 0.8s ease-in-out',
      },

      typography: (theme: any) => ({
        primary: {
          css: {
            '--tw-prose-body': 'oklch(var(--color-foreground))',
            '--tw-prose-headings': 'oklch(var(--color-primary))',
            '--tw-prose-links': 'oklch(var(--color-primary))',
            '--tw-prose-bold': 'oklch(var(--color-primary))',
            '--tw-prose-code': 'oklch(var(--color-primary))',
            '--tw-prose-quotes': 'oklch(var(--color-muted-foreground))',
            '--tw-prose-counters': 'oklch(var(--color-muted-foreground))',
            '--tw-prose-bullets': 'oklch(var(--color-muted-foreground))',
            '--tw-prose-hr': 'oklch(var(--color-border))',
            '--tw-prose-th-borders': 'oklch(var(--color-border))',
            '--tw-prose-td-borders': 'oklch(var(--color-border) / 0.5)',
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
    function ({ addUtilities }: any) {
      addUtilities({
        '.glass': {
          'backdrop-filter': 'blur(12px)',
          '-webkit-backdrop-filter': 'blur(12px)',
          'background': 'rgba(255, 255, 255, 0.08)',
          'border': '1px solid rgba(255, 255, 255, 0.12)',
        },
        '.glass-dark': {
          'background': 'rgba(30, 30, 30, 0.25)',
        },
      });
    },
  ],
};

export default config;