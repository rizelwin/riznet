"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  User, Shield, Bell, Palette, CreditCard, Users, Key,
  Monitor, ShieldAlert, ArrowRight, Crown, Zap, Receipt,
  MapPin, Settings, Activity, TrendingUp, CheckCircle2,
  AlertCircle, Clock, Calendar, Download, Eye, ShieldCheck,
  AlertTriangle, LogOut, Home, ChevronRight, Package,
  Database, Globe, Smartphone, Lock, Fingerprint,
  BarChart3, PieChart, LineChart, Target, Award,
  Star, Heart, MessageSquare, Share2, Bookmark,
  FileText, Image, Video, Music, Code, Terminal,
  Wifi, Server, HardDrive, Cpu, Battery, Signal,
  Navigation, Map, Compass, Flag, Building2, Home as HomeIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import AccountLayout from "@/components/account/AccountLayout";
import { useAuth } from "@/hooks/useAuth";

interface QuickLink {
  title: string;
  description: string;
  icon: any;
  href: string;
  color: string;
  badge?: string;
  stats?: string;
}

interface ActivityItem {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  icon: any;
  status: "success" | "warning" | "info";
}

interface SecurityStatus {
  twoFactor: boolean;
  lastPasswordChange: string;
  activeSessions: number;
  trustedDevices: number;
  securityScore: number;
}

interface SubscriptionInfo {
  plan: string;
  status: "active" | "trial" | "cancelled" | "expired";
  nextBilling: string;
  monthlyPrice: number;
  usage: {
    api: { used: number; limit: number };
    storage: { used: number; limit: number };
  };
}

export default function AccountClient() {
  const router = useRouter();
  const { profile, user, signOut, isAdmin } = useAuth();
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    totalLogins: 247,
    activeSessions: 3,
    apiCalls: 45230,
    storageUsed: 2.4,
  });

  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([
    {
      id: "1",
      action: "Login",
      description: "Logged in from Chrome on Windows",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      icon: LogOut,
      status: "success",
    },
    {
      id: "2",
      action: "Profile Updated",
      description: "Updated profile information",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      icon: User,
      status: "info",
    },
    {
      id: "3",
      action: "Password Changed",
      description: "Password changed successfully",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      icon: Lock,
      status: "success",
    },
    {
      id: "4",
      action: "Failed Login Attempt",
      description: "Failed login from unknown device",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      icon: AlertTriangle,
      status: "warning",
    },
  ]);

  const [securityStatus, setSecurityStatus] = useState<SecurityStatus>({
    twoFactor: true,
    lastPasswordChange: "2026-06-15",
    activeSessions: 3,
    trustedDevices: 2,
    securityScore: 95,
  });

  const [subscription, setSubscription] = useState<SubscriptionInfo>({
    plan: "Pro",
    status: "active",
    nextBilling: "2026-08-06",
    monthlyPrice: 299000,
    usage: {
      api: { used: 45230, limit: 100000 },
      storage: { used: 2.4, limit: 10 },
    },
  });

  const quickLinks: QuickLink[] = [
    {
      title: "Profile",
      description: "Update your personal information",
      icon: User,
      href: "/account/profile",
      color: "from-blue-500/20 to-cyan-500/20",
      stats: "Complete",
    },
    {
      title: "Security",
      description: "Password and 2FA settings",
      icon: Shield,
      href: "/account/security",
      color: "from-green-500/20 to-emerald-500/20",
      badge: "2FA Enabled",
    },
    {
      title: "Addresses",
      description: "Manage delivery addresses",
      icon: MapPin,
      href: "/account/addresses",
      color: "from-pink-500/20 to-rose-500/20",
      stats: "3 addresses",
    },
    {
      title: "Notifications",
      description: "Manage notification preferences",
      icon: Bell,
      href: "/account/notifications",
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "Appearance",
      description: "Customize theme and colors",
      icon: Palette,
      href: "/account/appearance",
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      title: "Billing",
      description: "Subscription and invoices",
      icon: CreditCard,
      href: "/account/billing",
      color: "from-[#00d4aa]/20 to-cyan-500/20",
      badge: "Pro Plan",
    },
    {
      title: "Team",
      description: "Manage team members",
      icon: Users,
      href: "/account/team",
      color: "from-indigo-500/20 to-purple-500/20",
      stats: "3 members",
    },
    {
      title: "API Keys",
      description: "Manage API access",
      icon: Key,
      href: "/account/api",
      color: "from-yellow-500/20 to-orange-500/20",
      stats: "2 keys",
    },
    {
      title: "Sessions",
      description: "Active login sessions",
      icon: Monitor,
      href: "/account/sessions",
      color: "from-teal-500/20 to-green-500/20",
      badge: "3 Active",
    },
    {
      title: "Privacy",
      description: "Data and privacy settings",
      icon: ShieldAlert,
      href: "/account/privacy",
      color: "from-red-500/20 to-pink-500/20",
    },
    {
      title: "Settings",
      description: "Advanced account settings",
      icon: Settings,
      href: "/account/settings",
      color: "from-slate-500/20 to-zinc-500/20",
    },
    {
      title: "Activity Logs",
      description: "View account activity",
      icon: Activity,
      href: "/account/activity",
      color: "from-violet-500/20 to-purple-500/20",
      stats: "247 events",
    },
  ];

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut();
      router.push("/");
    } catch (error) {
      toast.error("Failed to logout");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-400 bg-green-500/10";
      case "warning":
        return "text-yellow-400 bg-yellow-500/10";
      case "info":
        return "text-blue-400 bg-blue-500/10";
      default:
        return "text-zinc-400 bg-zinc-500/10";
    }
  };

  const getMemberSince = () => {
    if (profile?.created_at) {
      return new Date(profile.created_at).toLocaleDateString("id-ID", { 
        month: "long", 
        year: "numeric" 
      });
    }
    return "N/A";
  };

  return (
    <AccountLayout title="Account Dashboard" description="Overview of your account status and recent activity">
      <Card className="bg-gradient-to-br from-[#00d4aa]/5 via-cyan-500/5 to-blue-500/5 border-[#00d4aa]/30 backdrop-blur-xl">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="w-20 h-20 border-2 border-[#00d4aa]/30">
              <AvatarImage src={profile?.avatar_url || ""} alt={profile?.full_name || "User"} />
              <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white text-2xl">
                {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-zinc-100">
                  {profile?.full_name || "User"}
                </h2>
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                  <Crown className="w-3 h-3 mr-1" />
                  {isAdmin ? "Admin" : (profile?.role || "user")}
                </Badge>
                {securityStatus.twoFactor && (
                  <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    2FA
                  </Badge>
                )}
              </div>
              <p className="text-sm text-zinc-400 mb-3">{user?.email || "user@example.com"}</p>
              <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Member since {getMemberSince()}
                </span>
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  {stats.totalLogins} logins
                </span>
                <span className="flex items-center gap-1">
                  <Monitor className="w-3 h-3" />
                  {stats.activeSessions} active sessions
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-zinc-700" asChild>
                <Link href="/account/profile">
                  <User className="w-4 h-4 mr-2" />
                  Edit Profile
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-red-500/30 text-red-400 hover:bg-red-500/10" 
                onClick={handleLogout}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
                    Logging out...
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.totalLogins}</p>
                <p className="text-xs text-zinc-500">Total Logins</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Monitor className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.activeSessions}</p>
                <p className="text-xs text-zinc-500">Active Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Globe className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{(stats.apiCalls / 1000).toFixed(1)}K</p>
                <p className="text-xs text-zinc-500">API Calls</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <Database className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.storageUsed} GB</p>
                <p className="text-xs text-zinc-500">Storage Used</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                  <Crown className="w-5 h-5 text-[#00d4aa]" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Subscription</CardTitle>
                  <CardDescription className="text-zinc-400">Current plan and usage</CardDescription>
                </div>
              </div>
              <Badge className={
                subscription.status === "active"
                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                  : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
              }>
                {subscription.status.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 mb-1">Current Plan</p>
                <p className="text-2xl font-bold text-zinc-100">{subscription.plan}</p>
                <p className="text-sm text-[#00d4aa]">{formatPrice(subscription.monthlyPrice)}/month</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-zinc-500 mb-1">Next Billing</p>
                <p className="text-sm font-medium text-zinc-200">
                  {new Date(subscription.nextBilling).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </div>

            <Separator className="bg-zinc-800/50" />

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-zinc-400">API Calls</p>
                  <p className="text-xs text-zinc-500">{subscription.usage.api.used.toLocaleString()} / {subscription.usage.api.limit.toLocaleString()}</p>
                </div>
                <Progress value={(subscription.usage.api.used / subscription.usage.api.limit) * 100} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-zinc-400">Storage</p>
                  <p className="text-xs text-zinc-500">{subscription.usage.storage.used} GB / {subscription.usage.storage.limit} GB</p>
                </div>
                <Progress value={(subscription.usage.storage.used / subscription.usage.storage.limit) * 100} className="h-2" />
              </div>
            </div>

            <Button variant="outline" className="w-full border-zinc-700" asChild>
              <Link href="/account/billing">
                <CreditCard className="w-4 h-4 mr-2" />
                Manage Subscription
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Shield className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Security Status</CardTitle>
                  <CardDescription className="text-zinc-400">Account security overview</CardDescription>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-400">{securityStatus.securityScore}%</p>
                <p className="text-xs text-zinc-500">Security Score</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <p className="text-xs text-zinc-400">2FA</p>
                </div>
                <p className="text-sm font-medium text-zinc-200">
                  {securityStatus.twoFactor ? "Enabled" : "Disabled"}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div className="flex items-center gap-2 mb-1">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <p className="text-xs text-zinc-400">Password</p>
                </div>
                <p className="text-sm font-medium text-zinc-200">
                  {Math.floor((Date.now() - new Date(securityStatus.lastPasswordChange).getTime()) / 86400000)} days ago
                </p>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div className="flex items-center gap-2 mb-1">
                  <Monitor className="w-4 h-4 text-purple-400" />
                  <p className="text-xs text-zinc-400">Sessions</p>
                </div>
                <p className="text-sm font-medium text-zinc-200">{securityStatus.activeSessions} active</p>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <p className="text-xs text-zinc-400">Trusted</p>
                </div>
                <p className="text-sm font-medium text-zinc-200">{securityStatus.trustedDevices} devices</p>
              </div>
            </div>

            <Button variant="outline" className="w-full border-zinc-700" asChild>
              <Link href="/account/security">
                <Shield className="w-4 h-4 mr-2" />
                Security Settings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
        <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Activity className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold text-zinc-100">Recent Activity</CardTitle>
                <CardDescription className="text-zinc-400">Your latest account activities</CardDescription>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="text-[#00d4aa]" asChild>
              <Link href="/account/activity">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-3 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                >
                  <div className={`p-2 rounded-lg ${getStatusColor(activity.status)}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-zinc-200">{activity.action}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{activity.description}</p>
                  </div>
                  <p className="text-xs text-zinc-500 flex-shrink-0">{formatTimeAgo(activity.timestamp)}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-zinc-100">Quick Access</h2>
          <Badge variant="outline" className="border-zinc-700 text-zinc-400">
            {quickLinks.length} sections
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.title} href={link.href}>
                <Card className="bg-zinc-900/40 border-zinc-800/60 hover:border-[#00d4aa]/50 transition-all cursor-pointer group h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-zinc-300" />
                      </div>
                      {link.badge && (
                        <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20 text-xs">
                          {link.badge}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-zinc-100 mb-1 group-hover:text-[#00d4aa] transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-zinc-500 mb-3">{link.description}</p>
                    {link.stats && (
                      <p className="text-xs text-zinc-600 mb-2">{link.stats}</p>
                    )}
                    <div className="flex items-center text-xs text-[#00d4aa] font-medium">
                      Manage <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AccountLayout>
  );
}