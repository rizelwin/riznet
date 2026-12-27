"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { getSubscriberCount } from '@/lib/api/subscribers';

interface SubscriberData {
  count: number;
  profile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

const PROFILE_DATA = {
  name: process.env.NEXT_PUBLIC_PROFILE_NAME || 'Rizelwinhaner',
  avatar: process.env.NEXT_PUBLIC_PROFILE_AVATAR || '/assets/logo.webp',
  bio: process.env.NEXT_PUBLIC_PROFILE_BIO || 'Founder & Lead Technician',
};

export default function SubscribeSection() {
  const router = useRouter();
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const subscriberCount = await getSubscriberCount();
        setCount(subscriberCount);
      } catch (err) {
        console.error('Failed to load subscriber count:', err);
        setCount(0);
      } finally {
        setLoading(false);
      }
    };
    fetchCount();
  }, []);

  if (loading) {
    return (
      <div className="w-64 h-20 flex items-center justify-center">
        <Loader2 className="animate-spin text-muted-foreground"/>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      <div className="glass rounded-xl p-4 w-full max-w-[320px] shadow-lg border border-white/10 backdrop-blur-xl">
        <div className="flex items-start gap-3">
          <Image
            src={PROFILE_DATA.avatar}
            alt={PROFILE_DATA.name}
            width={52}
            height={52}
            className="rounded-full border border-white/20 shadow-sm object-cover"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-foreground text-sm leading-tight mb-1 truncate">
              {PROFILE_DATA.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
              {PROFILE_DATA.bio}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                {(count ?? 0).toLocaleString()} subscribers
              </span>
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs px-4 py-1.5 rounded-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 shadow-lg shadow-indigo-500/20"
                  onClick={() => router.push('/subscribe')}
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