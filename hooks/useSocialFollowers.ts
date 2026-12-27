// hooks/useSocialFollowers.ts
'use client';

import { useState, useEffect } from 'react';

interface SocialStats {
  instagram: number;
  youtube: number;
  facebook: number;
  tiktok: number;
  twitter: number;
  whatsapp: number;
  total: number;
  lastUpdated: number;
  isLive: boolean;
}

const DEFAULT_STATS: SocialStats = {
  instagram: 5200,
  youtube: 19000,
  facebook: 3800,
  tiktok: 8500,
  twitter: 2100,
  whatsapp: 500,
  total: 39100,
  lastUpdated: Date.now(),
  isLive: false,
};

const CACHE_KEY = 'riznet_social_stats';
const CACHE_DURATION = 5 * 60 * 1000;

export function useSocialFollowers() {
  const [stats, setStats] = useState<SocialStats>(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.lastUpdated < CACHE_DURATION) {
            setStats({ ...parsed, isLive: true });
            setLoading(false);
            return;
          }
        }

        const newStats: SocialStats = {
          instagram: await fetchInstagramFollowers(),
          youtube: await fetchYouTubeSubscribers(),
          facebook: await fetchFacebookFollowers(),
          tiktok: DEFAULT_STATS.tiktok,
          twitter: DEFAULT_STATS.twitter,
          whatsapp: DEFAULT_STATS.whatsapp,
          total: 0,
          lastUpdated: Date.now(),
          isLive: true,
        };

        newStats.total = newStats.instagram + newStats.youtube + newStats.facebook + newStats.tiktok + newStats.twitter + newStats.whatsapp;

        localStorage.setItem(CACHE_KEY, JSON.stringify(newStats));
        setStats(newStats);
      } catch (error) {
        console.error('Failed to fetch social stats:', error);
        setStats(DEFAULT_STATS);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();

    const interval = setInterval(fetchStats, CACHE_DURATION);
    return () => clearInterval(interval);
  }, []);

  return { stats, loading };
}

async function fetchInstagramFollowers(): Promise<number> {
  try {
    const response = await fetch('/api/social-stats/instagram');
    if (response.ok) {
      const data = await response.json();
      return data.followers || DEFAULT_STATS.instagram;
    }
  } catch (e) {}
  return DEFAULT_STATS.instagram;
}

async function fetchYouTubeSubscribers(): Promise<number> {
  try {
    const response = await fetch('/api/social-stats/youtube');
    if (response.ok) {
      const data = await response.json();
      return data.subscribers || DEFAULT_STATS.youtube;
    }
  } catch (e) {}
  return DEFAULT_STATS.youtube;
}

async function fetchFacebookFollowers(): Promise<number> {
  try {
    const response = await fetch('/api/social-stats/facebook');
    if (response.ok) {
      const data = await response.json();
      return data.followers || DEFAULT_STATS.facebook;
    }
  } catch (e) {}
  return DEFAULT_STATS.facebook;
}