'use client';

import { useEffect, useState, useCallback } from 'react';
import { Eye, Share2, MessageCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { articleActions } from '@/lib/api/interactions';
import { toast } from 'sonner';

interface ArticleStatsProps {
  slug: string;
  onShare?: () => void;
}

interface StatsData {
  views: number;
  shares: number;
  comments: number;
}

const DEFAULT_STATS: StatsData = {
  views: 0,
  shares: 0,
  comments: 0,
};

export function ArticleStats({ slug, onShare }: ArticleStatsProps) {
  const [stats, setStats] = useState<StatsData>(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewIncremented, setViewIncremented] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const fetchStats = useCallback(async (showError = false) => {
    if (!slug) return;

    try {
      setError(null);
      const response = await articleActions.getStats(slug);

      if (response.success) {
        setStats({
          views: response.views ?? 0,
          shares: response.shares ?? 0,
          comments: response.comments ?? 0,
        });
      } else {
        const errorMsg = response.error || 'Failed to fetch stats';
        if (showError) {
          setError(errorMsg);
          toast.error(errorMsg);
        }
      }
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to fetch stats';
      if (showError) {
        setError(errorMsg);
        toast.error(errorMsg);
      }
      console.error('[ArticleStats] Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  const incrementView = useCallback(async () => {
    if (!slug || viewIncremented) return;

    try {
      await articleActions.incrementViews(slug);
      setViewIncremented(true);
      await fetchStats();
    } catch (error) {
      console.warn('[ArticleStats] Failed to increment view:', error);
    }
  }, [slug, viewIncremented, fetchStats]);

  const handleShare = async () => {
    if (!slug || isSharing) return;

    try {
      setIsSharing(true);

      if (onShare) {
        onShare();
        return;
      }

      const response = await articleActions.share(slug);

      if (response.success) {
        const newShares = response.shares ?? 0;
        setStats(prev => ({ ...prev, shares: newShares }));

        if (navigator.share) {
          try {
            await navigator.share({
              title: document.title,
              url: window.location.href,
            });
            toast.success('Shared successfully!');
          } catch (shareError) {
            console.warn('Share cancelled or failed:', shareError);
          }
        } else {
          await navigator.clipboard.writeText(window.location.href);
          toast.success('Link copied to clipboard!');
        }
      } else {
        toast.error(response.error || 'Failed to share article');
      }
    } catch (error: any) {
      console.error('[ArticleStats] Share error:', error);
      toast.error(error.message || 'Failed to share article');
    } finally {
      setIsSharing(false);
    }
  };

  const handleRetry = () => {
    setLoading(true);
    fetchStats(true);
  };

  useEffect(() => {
    fetchStats();
    incrementView();

    const interval = setInterval(() => {
      fetchStats(false);
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchStats, incrementView]);

  if (loading && stats.views === 0 && stats.shares === 0) {
    return (
      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"
        role="status"
        aria-label="Loading article statistics"
      >
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-20 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"
          />
        ))}
      </div>
    );
  }

  if (error && stats.views === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 mb-6 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
        <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
        <p className="text-sm text-red-700 dark:text-red-300 mb-3">
          Failed to load statistics
        </p>
        <button
          onClick={handleRetry}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          aria-label="Retry loading statistics"
        >
          <RefreshCw className="w-4 h-4" />
          Retry
        </button>
      </div>
    );
  }

  const statItems = [
    {
      icon: Eye,
      label: 'Total Views',
      value: stats.views,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      ariaLabel: `${stats.views} total views`,
    },
    {
      icon: Share2,
      label: 'Total Shares',
      value: stats.shares,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      onClick: handleShare,
      disabled: isSharing,
      ariaLabel: `${stats.shares} total shares. Click to share`,
    },
    {
      icon: MessageCircle,
      label: 'Comments',
      value: stats.comments,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      ariaLabel: `${stats.comments} comments`,
    },
  ];

  return (
    <div
      className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"
      role="group"
      aria-label="Article statistics"
    >
      {statItems.map((item) => {
        const Icon = item.icon;
        const isClickable = !!item.onClick;

        return (
          <div
            key={item.label}
            className={`flex flex-col items-center justify-center p-4 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm transition-all ${
              isClickable
                ? 'hover:shadow-md cursor-pointer active:scale-95'
                : 'hover:shadow-md'
            } ${item.disabled ? 'opacity-50 pointer-events-none' : ''}`}
            onClick={item.onClick}
            role={isClickable ? 'button' : undefined}
            tabIndex={isClickable ? 0 : undefined}
            aria-label={item.ariaLabel}
            onKeyDown={
              isClickable
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      item.onClick?.();
                    }
                  }
                : undefined
            }
          >
            <div
              className={`w-12 h-12 rounded-full ${item.bgColor} flex items-center justify-center mb-2 transition-transform ${
                isClickable ? 'group-hover:scale-110' : ''
              }`}
            >
              <Icon className={`w-6 h-6 ${item.color}`} aria-hidden="true" />
            </div>
            <span
              className="text-2xl font-bold text-gray-900 dark:text-white"
              aria-hidden="true"
            >
              {item.value.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}