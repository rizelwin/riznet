'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { UserPlus, UserCheck, Loader2, Users } from 'lucide-react';
import { toggleFollow } from '@/lib/actions/follow-author';
import { useRouter } from 'next/navigation';

interface FollowButtonProps {
  authorSlug: string;
  initialFollowersCount: number;
  initialIsFollowing: boolean;
}

export default function FollowButton({ authorSlug, initialFollowersCount, initialIsFollowing }: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [followersCount, setFollowersCount] = useState(initialFollowersCount);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleToggle = async () => {
    setIsLoading(true);
    try {
      const result = await toggleFollow(authorSlug);
      
      if (result.success) {
        setIsFollowing(result.isFollowing);
        setFollowersCount(result.followersCount);
        toast(result.isFollowing ? 'Berhasil Mengikuti!' : 'Berhenti Mengikuti', {
          description: result.message,
        });
        router.refresh();
      } else {
        toast('Perlu Login', { description: result.message });
      }
    } catch (error) {
      toast('Error', { description: 'Terjadi kesalahan saat memproses.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full sm:w-auto">
      <Button
        onClick={handleToggle}
        disabled={isLoading}
        variant={isFollowing ? 'outline' : 'default'}
        size="lg"
        className={`
          w-full sm:w-auto font-semibold transition-all duration-300 min-w-[160px]
          ${isFollowing 
            ? 'border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-red-400 hover:text-red-600 dark:hover:border-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5'
          }
        `}
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 mr-2 animate-spin"/>
        ) : isFollowing ? (
          <UserCheck className="w-5 h-5 mr-2"/>
        ) : (
          <UserPlus className="w-5 h-5 mr-2"/>
        )}
        {isLoading ? 'Memproses...' : isFollowing ? 'Mengikuti' : 'Ikuti Author'}
      </Button>

      <div className="flex items-center justify-center sm:justify-start gap-1.5 text-sm text-slate-600 dark:text-slate-400">
        <Users className="w-4 h-4"/>
        <span className="font-bold text-slate-900 dark:text-white">
          {followersCount.toLocaleString('id-ID')}
        </span>
        <span>pengikut</span>
      </div>
    </div>
  );
}