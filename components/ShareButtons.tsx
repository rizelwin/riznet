'use client';

import { useState, useEffect } from 'react';
import { Share2, Twitter, Facebook, Copy, Check, Link as LinkIcon, Mail, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { articleActions } from '@/lib/api/interactions';
import { toast } from 'sonner';

const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.89-1.587-6.002.002-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.71zm7.037-16.916c-.22-.497-.455-.502-.657-.506-.17-.004-.366-.004-.562-.004-.196 0-.514.074-.782.362-.268.289-1.026 1.003-1.026 2.451 0 1.448 1.05 2.847 1.196 3.043.146.196 2.06 3.226 5.004 4.495.694.3 1.236.48 1.659.614.697.223 1.332.191 1.835.116.559-.083 1.716-.701 1.958-1.378.242-.677.242-1.253.169-1.378-.074-.125-.268-.196-.562-.343-.294-.146-1.716-.846-1.982-.943-.268-.098-.464-.146-.66.146-.196.294-.752.943-.921 1.139-.17.196-.342.22-.636.074-.294-.146-1.24-.458-2.362-1.46-.874-.778-1.466-1.74-1.637-2.034-.17-.294-.018-.453.128-.598.131-.13.294-.342.44-.513.146-.17.196-.294.294-.49.098-.196.049-.368-.024-.513-.074-.146-.66-1.593-.906-2.182z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const BASE_URL = 'https://riznetofficial.com';

interface ShareButtonsProps {
  slug: string;
  title: string;
}

export function ShareButtons({ slug, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const articleUrl = `${BASE_URL}/${slug}`;
  
  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  const trackShare = async (platform: string) => {
    try {
      const response = await articleActions.share(slug, platform);
      if (response.success) {
        console.log(`[ShareButtons] ${platform} share tracked successfully`);
      }
    } catch (error) {
      console.warn(`[ShareButtons] Failed to track ${platform} share:`, error);
    }
  };

  const handleCopy = async () => {
    setIsSharing(true);
    await trackShare('copy_link');
    
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      toast.success('Link berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = articleUrl;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        toast.success('Link berhasil disalin!');
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        console.error('Fallback copy failed:', fallbackErr);
        toast.error('Gagal menyalin link');
      }
      document.body.removeChild(textArea);
    } finally {
      setIsSharing(false);
    }
  };

  const handleShare = async () => {
    if (canShare) {
      setIsSharing(true);
      await trackShare('native_share');
      
      try { 
        await navigator.share({ title, text: title, url: articleUrl }); 
        toast.success('Artikel berhasil dibagikan!');
      } catch (err) { 
        if ((err as Error).name !== 'AbortError') {
          console.error('Share failed:', err);
          toast.error('Gagal membagikan artikel');
        }
      } finally {
        setIsSharing(false);
      }
    }
  };

  const handleExternalShare = async (href: string, platform: string) => {
    setIsSharing(true);
    await trackShare(platform);
    
    if (platform === 'instagram' || platform === 'tiktok') {
      toast.info(`Membuka ${platform}...`);
    }
    
    window.open(href, '_blank', 'noopener,noreferrer');
    setIsSharing(false);
  };

  const shareOptions = [
    { 
      name: 'WhatsApp', 
      icon: WhatsappIcon, 
      href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${articleUrl}`)}`, 
      platform: 'whatsapp',
      color: 'hover:bg-green-500/20 hover:border-green-500/50 hover:text-green-600 dark:hover:text-green-400', 
      ariaLabel: 'Bagikan via WhatsApp' 
    },
    { 
      name: 'Facebook', 
      icon: Facebook, 
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`, 
      platform: 'facebook',
      color: 'hover:bg-blue-600/20 hover:border-blue-600/50 hover:text-blue-700 dark:hover:text-blue-500', 
      ariaLabel: 'Bagikan di Facebook' 
    },
    { 
      name: 'Twitter', 
      icon: Twitter, 
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(articleUrl)}`, 
      platform: 'twitter',
      color: 'hover:bg-sky-400/20 hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-400', 
      ariaLabel: 'Bagikan di Twitter' 
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      href: `https://www.instagram.com/rizelwinhaner`, 
      platform: 'instagram',
      color: 'hover:bg-pink-500/20 hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-400', 
      ariaLabel: 'Follow di Instagram' 
    },
    { 
      name: 'TikTok', 
      icon: TikTokIcon, 
      href: `https://www.tiktok.com/@rizelwinhaner`, 
      platform: 'tiktok',
      color: 'hover:bg-black/20 hover:border-black/50 hover:text-black dark:hover:text-white', 
      ariaLabel: 'Follow di TikTok' 
    },
    { 
      name: 'Email', 
      icon: Mail, 
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Baca artikel ini: ${articleUrl}`)}`, 
      platform: 'email',
      color: 'hover:bg-yellow-500/20 hover:border-yellow-500/50 hover:text-yellow-600 dark:hover:text-yellow-400', 
      ariaLabel: 'Bagikan via Email' 
    },
    { 
      name: copied ? 'Tersalin' : 'Salin Tautan', 
      icon: copied ? Check : Copy, 
      href: '#', 
      platform: 'copy_link',
      onClick: handleCopy, 
      color: copied ? 'bg-green-500/20 border-green-500/50 text-green-600 dark:text-green-400' : 'hover:bg-purple-500/20 hover:border-purple-500/50 hover:text-purple-600 dark:hover:text-purple-400', 
      ariaLabel: copied ? 'Tautan tersalin' : 'Salin tautan' 
    },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      {canShare && (
        <Button 
          onClick={handleShare} 
          disabled={isSharing}
          className="mb-2 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-white/30 dark:border-white/10 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Share2 className="w-5 h-5 mr-2" /> 
          {isSharing ? 'Membagikan...' : 'Bagikan Artikel'}
        </Button>
      )}

      <div className="flex flex-wrap justify-center gap-2">
        <TooltipProvider>
          {shareOptions.map((option) => (
            <Tooltip key={option.name}>
              <TooltipTrigger asChild>
                {option.href === '#' ? (
                  <button 
                    onClick={option.onClick} 
                    disabled={isSharing}
                    className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-md text-gray-700 dark:text-gray-300 transition-all duration-300 ${option.color} hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`} 
                    aria-label={option.ariaLabel}
                  >
                    <option.icon className="w-4 h-4" />
                    <span className="text-sm font-medium hidden sm:inline">{option.name}</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => handleExternalShare(option.href, option.platform)} 
                    disabled={isSharing}
                    className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-black/30 backdrop-blur-md text-gray-700 dark:text-gray-300 transition-all duration-300 ${option.color} hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`} 
                    aria-label={option.ariaLabel}
                  >
                    <option.icon className="w-4 h-4" />
                    <span className="text-sm font-medium hidden sm:inline">{option.name}</span>
                  </button>
                )}
              </TooltipTrigger>
              <TooltipContent className="glass-tooltip">
                <p>{option.ariaLabel}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
    </div>
  );
}