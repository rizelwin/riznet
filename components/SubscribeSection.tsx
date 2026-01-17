// components/SubscribeSection.tsx
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface SubscriberData {
  count: number;
  profile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

export default function SubscribeSection() {
  const [data, setData] = useState<SubscriberData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/subscribers');
        if (!res.ok) throw new Error('Failed to load');
        const json = await res.json();
        setData(json);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-64 h-20 flex items-center justify-center">
        <Loader2 className="animate-spin text-muted"/>
      </div>
    );
  }

  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      <div className="glass rounded-xl p-4 w-full max-w-[320px] shadow-lg border">
        <div className="flex items-start gap-3">
          <Image
            src={data.profile.avatar}
            alt={data.profile.name}
            width={52}
            height={52}
            className="rounded-full border border-white/20 shadow-sm"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-foreground text-sm leading-tight mb-1 truncate">
              {data.profile.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
              {data.profile.bio}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-primary">
                {data.count.toLocaleString()} subscribers
              </span>
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs px-3 py-1.5 rounded-md font-semibold"
                  onClick={() => window.location.href = '/subscribe'}
                >
                  Subscribe
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}