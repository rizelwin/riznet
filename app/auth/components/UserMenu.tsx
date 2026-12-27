'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, 
  Settings, 
  Shield, 
  Loader2, 
  LayoutDashboard,
  User,
  Mail,
  Copy,
  Check,
  Eye,
  Crown,
  Sparkles,
  Activity,
  Bell,
  CreditCard,
  HelpCircle,
  Moon,
  Sun,
  Monitor,
  Globe,
  ShieldCheck,
  AlertCircle,
  Zap
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuShortcut,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { isDevMode } from '@/lib/dev-mode';

interface QuickAction {
  label: string;
  icon: any;
  href: string;
  shortcut?: string;
  badge?: string;
  adminOnly?: boolean;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    label: 'Profile Settings',
    icon: Settings,
    href: '/account/profile',
  },
  {
    label: 'Notifications',
    icon: Bell,
    href: '/account/notifications',
    badge: '3',
  },
  {
    label: 'Billing',
    icon: CreditCard,
    href: '/account/billing',
  },
  {
    label: 'Help & Support',
    icon: HelpCircle,
    href: '/help',
  },
  {
    label: 'Admin Panel',
    icon: Shield,
    href: '/dashboard/admin',
    adminOnly: true,
  },
];

const PROVIDER_INFO: Record<string, { 
  name: string; 
  color: string; 
  icon: any;
}> = {
  google: { 
    name: 'Google', 
    color: 'text-red-500',
    icon: Globe,
  },
  facebook: { 
    name: 'Facebook', 
    color: 'text-blue-500',
    icon: Globe,
  },
  github: { 
    name: 'GitHub', 
    color: 'text-gray-400',
    icon: Globe,
  },
  email: { 
    name: 'Email', 
    color: 'text-green-500',
    icon: Mail,
  },
};

export default function UserMenu() {
  const router = useRouter();
  const { 
    user, 
    profile, 
    loading, 
    isAdmin, 
    isSuperAdmin, 
    isOAuthUser, 
    authProvider,
    signOut 
  } = useAuth();
  
  const [loggingOut, setLoggingOut] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  const userName = useMemo(() => {
    return profile?.full_name ||
           profile?.username ||
           user?.user_metadata?.full_name ||
           user?.email?.split('@')[0] ||
           'User';
  }, [profile, user]);

  const userAvatar = useMemo(() => {
    return profile?.avatar_url || 
           user?.user_metadata?.avatar_url || 
           null;
  }, [profile, user]);

  const userEmail = useMemo(() => {
    return user?.email || profile?.email || '';
  }, [user, profile]);

  const profileCompletion = useMemo(() => {
    if (!profile) return 0;
    
    const fields = [
      profile.full_name,
      profile.phone,
      profile.avatar_url,
      profile.bio,
      profile.location,
    ];
    
    const filled = fields.filter(f => f && String(f).trim().length > 0).length;
    return Math.round((filled / fields.length) * 100);
  }, [profile]);

  const providerBadge = useMemo(() => {
    if (!isOAuthUser || !authProvider) return null;
    return PROVIDER_INFO[authProvider];
  }, [isOAuthUser, authProvider]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);

    try {
      await signOut();

      toast.success('Logged out successfully', {
        description: 'See you again!',
        icon: <Check className="w-4 h-4 text-green-500" />,
      });

      router.push('/');
      router.refresh();
    } catch (error: any) {
      toast.error('Logout failed', {
        description: error?.message || 'Please try again',
        action: {
          label: 'Retry',
          onClick: () => handleLogout(),
        },
      });
    } finally {
      setLoggingOut(false);
    }
  }, [signOut, router]);

  const handleCopyEmail = useCallback(async () => {
    if (!userEmail) return;

    try {
      await navigator.clipboard.writeText(userEmail);
      setCopied(true);
      
      toast.success('Email copied!', {
        description: userEmail,
        duration: 2000,
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy email');
    }
  }, [userEmail]);

  const handleNavigate = useCallback((href: string) => {
    router.push(href);
  }, [router]);

  const visibleActions = useMemo(() => {
    return QUICK_ACTIONS.filter(action => {
      if (action.adminOnly && !isAdmin) return false;
      return true;
    });
  }, [isAdmin]);

  if (loading) {
    return (
      <div className="w-10 h-10 rounded-full bg-zinc-800 animate-pulse" />
    );
  }

  if (!user && !isDevMode()) {
    return (
      <Button
        onClick={() => router.push('/login')}
        className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-6 transition-all shadow-lg shadow-emerald-500/20"
      >
        <User className="w-4 h-4 mr-2" />
        Sign In
      </Button>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="relative h-10 w-10 rounded-full p-0 hover:bg-zinc-800/50 transition-all group"
            aria-label="User menu"
          >
            <Avatar className="h-10 w-10 border-2 border-emerald-500/50 group-hover:border-emerald-500 transition-colors">
              <AvatarImage
                src={userAvatar || ''}
                alt={userName}
                className="object-cover"
              />
              <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-cyan-600 text-white font-semibold">
                {userName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-zinc-900 ${
              isOnline ? 'bg-green-500' : 'bg-gray-500'
            }`} />
            
            {isAdmin && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                <Crown className="w-2.5 h-2.5 text-white" />
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-72 bg-zinc-900/95 backdrop-blur-xl border-zinc-800 text-white shadow-2xl"
          align="end"
          sideOffset={8}
        >
          <DropdownMenuLabel className="font-normal p-4">
            <div className="flex items-start gap-3">
              <div className="relative">
                <Avatar className="h-12 w-12 border-2 border-emerald-500/50 cursor-pointer" onClick={() => setShowPreview(true)}>
                  <AvatarImage
                    src={userAvatar || ''}
                    alt={userName}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-cyan-600 text-white font-semibold text-lg">
                    {userName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-zinc-900 ${
                  isOnline ? 'bg-green-500' : 'bg-gray-500'
                }`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium leading-none truncate">
                    {userName}
                  </p>
                  {isSuperAdmin && (
                    <Crown className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />
                  )}
                </div>
                
                <div className="flex items-center gap-1 mt-1">
                  <p className="text-xs leading-none text-zinc-400 truncate">
                    {userEmail}
                  </p>
                  <button
                    onClick={handleCopyEmail}
                    className="flex-shrink-0 hover:text-emerald-400 transition-colors"
                    aria-label="Copy email"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                
                <div className="flex items-center gap-2 mt-2">
                  {isAdmin && (
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">
                      <ShieldCheck className="w-2.5 h-2.5 mr-0.5" />
                      {isSuperAdmin ? 'Super Admin' : 'Admin'}
                    </Badge>
                  )}
                  
                  {providerBadge && (
                    <Badge className={`bg-zinc-800 ${providerBadge.color} border-zinc-700 text-[10px]`}>
                      <providerBadge.icon className="w-2.5 h-2.5 mr-0.5" />
                      {providerBadge.name}
                    </Badge>
                  )}
                  
                  {isDevMode() && (
                    <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-[10px]">
                      <Zap className="w-2.5 h-2.5 mr-0.5" />
                      DEV
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-zinc-800">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-zinc-400">Profile Completion</span>
                <span className="text-xs font-medium text-emerald-400">
                  {profileCompletion}%
                </span>
              </div>
              <Progress value={profileCompletion} className="h-1.5" />
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="bg-zinc-800" />

          <DropdownMenuGroup>
            {visibleActions.map((action) => {
              const Icon = action.icon;
              
              return (
                <DropdownMenuItem
                  key={action.href}
                  onClick={() => handleNavigate(action.href)}
                  className="cursor-pointer hover:bg-zinc-800/50 focus:bg-zinc-800/50 transition-colors py-2"
                >
                  <Icon className="mr-2 h-4 w-4 text-zinc-400" />
                  <span className="flex-1">{action.label}</span>
                  {action.badge && (
                    <Badge className="ml-2 bg-red-500/10 text-red-400 border-red-500/20 text-[10px] px-1.5">
                      {action.badge}
                    </Badge>
                  )}
                  {action.shortcut && (
                    <DropdownMenuShortcut className="text-[10px] text-zinc-500">
                      {action.shortcut}
                    </DropdownMenuShortcut>
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="bg-zinc-800" />

          <DropdownMenuItem
            onClick={handleLogout}
            disabled={loggingOut}
            className="cursor-pointer hover:bg-red-900/30 focus:bg-red-900/30 text-red-400 transition-colors py-2"
          >
            {loggingOut ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="mr-2 h-4 w-4" />
            )}
            <span>{loggingOut ? 'Logging out...' : 'Log out'}</span>
            <DropdownMenuShortcut className="text-[10px] text-zinc-500">
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-md bg-zinc-900 border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-emerald-400" />
              Profile Preview
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              {userName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="relative">
              <Avatar className="w-32 h-32 border-4 border-emerald-500/50 shadow-2xl shadow-emerald-500/20">
                <AvatarImage
                  src={userAvatar || ''}
                  alt={userName}
                  className="object-cover"
                />
                <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-cyan-600 text-white font-bold text-5xl">
                  {userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <span className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-4 border-zinc-900 ${
                isOnline ? 'bg-green-500' : 'bg-gray-500'
              }`} />
            </div>
            
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <h3 className="text-xl font-bold">
                  {userName}
                </h3>
                {isSuperAdmin && (
                  <Crown className="w-5 h-5 text-yellow-500" />
                )}
              </div>
              
              <p className="text-sm text-zinc-400">
                {userEmail}
              </p>
              
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {isAdmin && (
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    {isSuperAdmin ? 'Super Admin' : 'Admin'}
                  </Badge>
                )}
                
                {providerBadge && (
                  <Badge className={`bg-zinc-800 ${providerBadge.color} border-zinc-700`}>
                    <providerBadge.icon className="w-3 h-3 mr-1" />
                    via {providerBadge.name}
                  </Badge>
                )}
                
                <Badge className={isOnline ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20'}>
                  <Activity className="w-3 h-3 mr-1" />
                  {isOnline ? 'Online' : 'Offline'}
                </Badge>
              </div>
              
              <div className="pt-4 w-full max-w-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-zinc-400">Profile Completion</span>
                  <span className="text-sm font-bold text-emerald-400">
                    {profileCompletion}%
                  </span>
                </div>
                <Progress value={profileCompletion} className="h-2" />
              </div>
            </div>
            
            <div className="flex gap-2 w-full pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowPreview(false);
                  handleNavigate('/account/profile');
                }}
                className="flex-1 border-zinc-700 hover:bg-zinc-800"
              >
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              
              {userAvatar && (
                <Button
                  variant="outline"
                  onClick={() => {
                    window.open(userAvatar, '_blank');
                  }}
                  className="border-zinc-700 hover:bg-zinc-800"
                >
                  <Eye className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}