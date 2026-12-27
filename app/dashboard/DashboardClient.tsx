'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo, useCallback } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  ShoppingCart,
  CreditCard,
  Package,
  Zap,
  Download,
  Settings,
  Bell,
  Shield,
  Activity,
  Code2,
  Bug,
  Sparkles,
  Crown,
  ShieldCheck,
  BarChart3,
  MessageSquare,
  Star,
  Wrench,
  Megaphone,
  Database,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Clock,
  Wallet,
  Send,
  ArrowLeftRight,
  Repeat,
  MoreHorizontal,
  Search,
  Filter,
  Calendar,
  Eye,
  ExternalLink,
  FileText,
  Receipt,
  CheckCircle2,
  XCircle,
  Loader2,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { SubscriptionList } from '@/components/dashboard/subscriptions/SubscriptionList';
import { InvoiceList } from '@/components/dashboard/billing/InvoiceList';
import { BillingHistory } from '@/components/dashboard/billing/BillingHistory';
import { TaxInfo } from '@/components/dashboard/billing/TaxInfo';
import { PageHeader } from './_components/layout/PageHeader';
import { getUserDisplayName } from '@/types/profile';
import { articleActions } from '@/lib/actions/articles';

interface MonthlyRevenue {
  month: string;
  revenue: number;
  orders: number;
  year: number;
  monthIndex: number;
}

interface Subscription {
  id: string;
  plan_name: string;
  plan_slug: string;
  status: string;
  current_period_end: string;
  price_idr: number;
  billing_cycle: string;
  auto_renew: boolean;
}

interface Order {
  id: string;
  order_number: string;
  total_amount_idr: number;
  status: string;
  payment_method: string | null;
  created_at: string;
}

interface Invoice {
  id: string;
  invoice_number: string;
  amount: number;
  status: string;
  issued_at: string;
  paid_at?: string;
  pdf_url?: string;
}

type ActivityType = 'user' | 'order' | 'payment' | 'alert';

interface Activity {
  id: string;
  action: string;
  user_name?: string;
  created_at: string;
  type: ActivityType;
}

interface ActivityLog {
  id: string;
  action: string;
  entity_type: string | null;
  created_at: string;
}

interface DashboardStats {
  totalRevenue: number;
  activeUsers: number;
  activeSubscriptions: number;
  totalOrders: number;
  recentOrders: Order[];
  activeSubscriptionsList: Subscription[];
  totalSpending: number;
  invoices: Invoice[];
  billingHistory: Array<{
    id: string;
    date: string;
    description: string;
    amount: number;
    status: 'success' | 'failed' | 'pending';
    payment_method: string;
  }>;
  activities: Activity[];
  monthlyRevenue: MonthlyRevenue[];
  cartItemsCount: number;
  pendingOrdersCount: number;
  globalTotalUsers: number;
  globalTotalRevenue: number;
  globalActiveServices: number;
  globalPendingReviews: number;
  globalNewComments: number;
}

interface DashboardClientProps {
  devMode?: boolean;
}

interface TopArticle {
  id: string;
  title: string;
  slug: string;
  views: number;
  change: number | string;
  category: string;
  icon: string;
}

interface PortfolioItem {
  name: string;
  symbol: string;
  value: string;
  change: string;
  positive: boolean;
  icon: any;
  color: string;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

function getMonthName(monthIndex: number): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[monthIndex] || 'Jan';
}

function calculateMonthlyRevenue(orders: Order[], monthsBack: number = 6): MonthlyRevenue[] {
  const now = new Date();
  const result: MonthlyRevenue[] = [];
  
  for (let i = monthsBack - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const monthName = getMonthName(monthIndex);
    
    const monthOrders = orders.filter(order => {
      const orderDate = new Date(order.created_at);
      return (
        order.status === 'paid' &&
        orderDate.getFullYear() === year &&
        orderDate.getMonth() === monthIndex
      );
    });
    
    const revenue = monthOrders.reduce((sum, order) => {
      return sum + (order.total_amount_idr || 0);
    }, 0);
    
    result.push({
      month: monthName,
      revenue,
      orders: monthOrders.length,
      year,
      monthIndex,
    });
  }
  
  return result;
}

function mapEntityTypeToActivityType(entityType: string | null): ActivityType {
  if (!entityType) return 'order';
  const type = entityType.toLowerCase();
  if (type === 'user' || type === 'profile') return 'user';
  if (type === 'payment' || type === 'invoice') return 'payment';
  if (type === 'alert' || type === 'notification') return 'alert';
  return 'order';
}

export function DashboardClient({ devMode = false }: DashboardClientProps) {
  const router = useRouter();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);

  const { user, profile, loading, isAdmin, isSuperAdmin } = useAuth();
  const isAdminUser = isAdmin;
  const isSuperAdminUser = isSuperAdmin;

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [chartTimeframe, setChartTimeframe] = useState<string>('7D');
  const [tableTimeframe, setTableTimeframe] = useState<string>('24H');

  const [topArticles, setTopArticles] = useState<TopArticle[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-GB', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (mounted && user && supabase) {
      loadDashboardData();
    }
  }, [mounted, user, supabase]);

  useEffect(() => {
    const fetchTopArticles = async () => {
      setLoadingArticles(true);
      const result = await articleActions.getTopArticles(6);
      if (result.success && result.data) {
        setTopArticles(result.data);
      }
      setLoadingArticles(false);
    };

    fetchTopArticles();
  }, []);

  const loadDashboardData = useCallback(async () => {
    if (!user || !supabase) {
      console.warn('[Dashboard] Cannot load data: user or supabase not available');
      setLoadingData(false);
      return;
    }

    try {
      setLoadingData(true);

      const [
        subscriptionsResult,
        ordersResult,
        invoicesResult,
        activitiesResult,
        cartResult,
        pendingOrdersResult,
      ] = await Promise.allSettled([
        supabase
          .from('user_subscriptions')
          .select(`
            *,
            subscription_plans (
              name,
              price_idr,
              slug
            )
          `)
          .eq('user_id', user.id)
          .eq('status', 'active'),
        
        supabase
          .from('orders')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5),
        
        supabase
          .from('invoices')
          .select('*')
          .eq('user_id', user.id)
          .order('issued_at', { ascending: false })
          .limit(5),
        
        supabase
          .from('activity_logs')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(8),
        
        supabase
          .from('cart_items')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),
        
        supabase
          .from('orders')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id)
          .in('status', ['pending', 'processing']),
      ]);

      const subscriptions = subscriptionsResult.status === 'fulfilled' 
        ? subscriptionsResult.value.data 
        : null;
      const orders = ordersResult.status === 'fulfilled' 
        ? ordersResult.value.data as Order[] | null
        : null;
      const invoices = invoicesResult.status === 'fulfilled' 
        ? invoicesResult.value.data || []
        : [];
      const activities = activitiesResult.status === 'fulfilled' 
        ? activitiesResult.value.data as ActivityLog[] | null
        : null;
      const cartItemsCount = cartResult.status === 'fulfilled' 
        ? cartResult.value.count || 0 
        : 0;
      const pendingOrdersCount = pendingOrdersResult.status === 'fulfilled' 
        ? pendingOrdersResult.value.count || 0 
        : 0;

      if (subscriptionsResult.status === 'rejected') {
        console.error('[Dashboard] Failed to load subscriptions:', subscriptionsResult.reason);
      }
      if (ordersResult.status === 'rejected') {
        console.error('[Dashboard] Failed to load orders:', ordersResult.reason);
      }
      if (invoicesResult.status === 'rejected') {
        console.error('[Dashboard] Failed to load invoices:', invoicesResult.reason);
      }
      if (activitiesResult.status === 'rejected') {
        console.error('[Dashboard] Failed to load activities:', activitiesResult.reason);
      }

      const totalSpending = orders?.reduce((sum: number, order: Order) => {
        return sum + (order.total_amount_idr || 0);
      }, 0) || 0;

      const monthlyRevenue = calculateMonthlyRevenue(orders || [], 6);

      let globalTotalUsers = 0;
      let globalTotalRevenue = 0;
      let globalActiveServices = 0;
      let globalPendingReviews = 0;
      let globalNewComments = 0;

      if (isAdminUser) {
        const [
          usersResult,
          revenueResult,
          servicesResult,
          reviewsResult,
          commentsResult,
        ] = await Promise.allSettled([
          supabase.from('profiles').select('*', { count: 'exact', head: true }),
          supabase
            .from('orders')
            .select('total_amount_idr')
            .eq('status', 'paid'),
          supabase
            .from('services')
            .select('*', { count: 'exact', head: true })
            .in('status', ['pending', 'received', 'diagnosing', 'in-progress', 'quotation', 'quality-check']),
          supabase
            .from('reviews')
            .select('*', { count: 'exact', head: true })
            .eq('is_deleted', false)
            .or('status.eq.pending,status.is.null'),
          supabase
            .from('comments')
            .select('*', { count: 'exact', head: true })
            .eq('is_approved', true)
            .eq('is_deleted', false)
            .eq('is_spam', false)
            .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
        ]);

        globalTotalUsers = usersResult.status === 'fulfilled' 
          ? usersResult.value.count || 0 
          : 0;

        const revenueData = revenueResult.status === 'fulfilled' 
          ? revenueResult.value.data || [] 
          : [];
        globalTotalRevenue = revenueData.reduce((sum: number, o: any) => {
          return sum + (o.total_amount_idr || 0);
        }, 0);

        globalActiveServices = servicesResult.status === 'fulfilled' 
          ? servicesResult.value.count || 0 
          : 0;
        globalPendingReviews = reviewsResult.status === 'fulfilled' 
          ? reviewsResult.value.count || 0 
          : 0;
        globalNewComments = commentsResult.status === 'fulfilled' 
          ? commentsResult.value.count || 0 
          : 0;
      }

      const mappedSubscriptions: Subscription[] = subscriptions?.map((sub: any) => ({
        id: sub.id,
        plan_name: sub.subscription_plans?.name || 'Unknown Plan',
        plan_slug: sub.subscription_plans?.slug || 'unknown',
        status: sub.status || 'active',
        current_period_end: sub.current_period_end || new Date().toISOString(),
        price_idr: sub.subscription_plans?.price_idr || 0,
        billing_cycle: sub.billing_cycle || 'monthly',
        auto_renew: sub.auto_renew || false,
      })) || [];

      const mappedInvoices: Invoice[] = (invoices as any[]).map((inv: any) => ({
        id: inv.id,
        invoice_number: inv.invoice_number || inv.number || 'INV-UNKNOWN',
        amount: inv.amount || inv.total_amount || inv.total_amount_idr || 0,
        status: inv.status || 'open',
        issued_at: inv.issued_at || inv.created_at || new Date().toISOString(),
        paid_at: inv.paid_at || null,
        pdf_url: inv.pdf_url || null,
      }));

      const mappedActivities: Activity[] = activities?.map((a: ActivityLog) => ({
        id: a.id,
        action: a.action,
        created_at: a.created_at,
        type: mapEntityTypeToActivityType(a.entity_type),
      })) || [];

      setStats({
        totalRevenue: totalSpending,
        activeUsers: 0,
        activeSubscriptions: mappedSubscriptions.length,
        totalOrders: orders?.length || 0,
        recentOrders: orders || [],
        activeSubscriptionsList: mappedSubscriptions,
        totalSpending,
        invoices: mappedInvoices,
        billingHistory: orders?.map((o: Order) => ({
          id: o.id,
          date: o.created_at,
          description: `Order #${o.order_number}`,
          amount: o.total_amount_idr,
          status: o.status === 'paid' ? 'success' : o.status === 'failed' ? 'failed' : 'pending',
          payment_method: o.payment_method || 'Unknown',
        })) || [],
        activities: mappedActivities,
        monthlyRevenue,
        cartItemsCount,
        pendingOrdersCount,
        globalTotalUsers,
        globalTotalRevenue,
        globalActiveServices,
        globalPendingReviews,
        globalNewComments,
      });

      setLastUpdated(new Date());
      
      console.log('[Dashboard] ✅ Data loaded successfully', {
        orders: orders?.length || 0,
        subscriptions: mappedSubscriptions.length,
        invoices: mappedInvoices.length,
        activities: mappedActivities.length,
        monthlyRevenue: monthlyRevenue.length,
      });
      
    } catch (error) {
      console.error('[Dashboard] Failed to load data:', error);
      toast.error('Gagal memuat data dashboard', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoadingData(false);
      setIsRefreshing(false);
    }
  }, [user, supabase, isAdminUser]);

  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    await loadDashboardData();
    
    toast.success('Data diperbarui', {
      description: 'Dashboard data telah di-refresh',
      duration: 2000,
    });
  }, [isRefreshing, loadDashboardData]);

  const portfolioItems: PortfolioItem[] = [
    {
      name: 'Subscriptions',
      symbol: 'ACTIVE/PLAN',
      value: formatNumber(stats?.activeSubscriptions || 0),
      change: '+3.1%',
      positive: true,
      icon: Package,
      color: 'from-green-500 to-emerald-600',
    },
    {
      name: 'Orders',
      symbol: 'TOTAL/ALL',
      value: formatNumber(stats?.totalOrders || 0),
      change: '+0.8%',
      positive: true,
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      name: 'Revenue',
      symbol: 'IDR/MONTH',
      value: formatCurrency(stats?.globalTotalRevenue || 0),
      change: '-1.2%',
      positive: false,
      icon: DollarSign,
      color: 'from-purple-500 to-pink-600',
    },
    {
      name: 'Services',
      symbol: 'ACTIVE/NOW',
      value: formatNumber(stats?.globalActiveServices || 0),
      change: '+5.6%',
      positive: true,
      icon: Wrench,
      color: 'from-amber-500 to-orange-600',
    },
  ];

  const chartData = useMemo(() => {
    const data = stats?.monthlyRevenue || [];
    return data.map((item, index) => ({
      label: item.month,
      value: item.revenue,
      date: `${item.month} ${item.year}`,
      change: index > 0 
        ? ((item.revenue - data[index - 1].revenue) / (data[index - 1].revenue || 1) * 100).toFixed(2)
        : '0',
    }));
  }, [stats?.monthlyRevenue]);

  const maxChartValue = useMemo(() => {
    return Math.max(...chartData.map(d => d.value), 1);
  }, [chartData]);

  const chartPath = useMemo(() => {
    if (chartData.length === 0) return '';
    const width = 100;
    const height = 100;
    const points = chartData.map((d, i) => {
      const x = (i / (chartData.length - 1)) * width;
      const y = height - (d.value / maxChartValue) * height * 0.8 - 10;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  }, [chartData, maxChartValue]);

  const chartAreaPath = useMemo(() => {
    if (chartData.length === 0) return '';
    const width = 100;
    const height = 100;
    const points = chartData.map((d, i) => {
      const x = (i / (chartData.length - 1)) * width;
      const y = height - (d.value / maxChartValue) * height * 0.8 - 10;
      return `${x},${y}`;
    });
    return `M 0,${height} L ${points.join(' L ')} L ${width},${height} Z`;
  }, [chartData, maxChartValue]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'pending':
      case 'processing':
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
      case 'success':
        return 'text-green-500';
      case 'failed':
        return 'text-red-500';
      case 'pending':
      case 'processing':
        return 'text-yellow-500';
      default:
        return 'text-gray-500';
    }
  };

  const generateSparkline = (positive: boolean) => {
    const points = Array.from({ length: 20 }, () => Math.random() * 100);
    if (positive) {
      points.sort((a, b) => a - b + (Math.random() - 0.5) * 20);
    } else {
      points.sort((a, b) => b - a + (Math.random() - 0.5) * 20);
    }
    const path = points.map((p, i) => {
      const x = (i / (points.length - 1)) * 100;
      return `${x},${100 - p}`;
    }).join(' ');
    return path;
  };

  if (!mounted || loading || loadingData) {
    return (
      <div className="min-h-screen bg-[#0a0e1a] p-6">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <Skeleton className="h-64 w-full rounded-2xl bg-gray-900/50" />
              <Skeleton className="h-96 w-full rounded-2xl bg-gray-900/50" />
            </div>
            <div className="col-span-12 lg:col-span-9 space-y-6">
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <Skeleton key={i} className="h-32 w-full rounded-xl bg-gray-900/50" />
                ))}
              </div>
              <Skeleton className="h-80 w-full rounded-2xl bg-gray-900/50" />
              <Skeleton className="h-96 w-full rounded-2xl bg-gray-900/50" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] p-4 sm:p-6">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="balance-card"
            >
              <div className="balance-header">
                <span className="balance-title">My Balance</span>
                <div className="chain-selector">
                  <span className="text-yellow-500">◈</span>
                  <span className="chain-text">
                    {stats?.activeSubscriptionsList?.[0]?.plan_name || 'Free Plan'}
                  </span>
                </div>
              </div>

              <div className="balance-amount">
                {formatCurrency(stats?.totalSpending || 0)}
              </div>

              <div className="balance-meta">
                <span className="balance-time">
                  <Clock className="w-3 h-3" />
                  {currentTime}
                </span>
                <button
                  onClick={handleRefresh}
                  className="refresh-btn"
                  disabled={isRefreshing}
                >
                  <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>

              <div className="action-grid">
                <button
                  onClick={() => router.push('/subscribe')}
                  className="action-btn"
                >
                  <Wallet className="w-4 h-4" />
                  Deposit
                </button>
                <button
                  onClick={() => router.push('/dashboard/billing')}
                  className="action-btn"
                >
                  <Send className="w-4 h-4" />
                  Withdraw
                </button>
                <button
                  onClick={() => router.push('/cart')}
                  className="action-btn"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  Swap
                </button>
                <button
                  onClick={() => router.push('/dashboard/orders')}
                  className="action-btn"
                >
                  <Repeat className="w-4 h-4" />
                  Transfer
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="assets-list-card"
            >
              <div className="card-header">
                <h3 className="card-title">Top Articles</h3>
                <button className="more-btn">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="assets-header">
                <span>Artikel</span>
                <span>Views</span>
                <span>Trend</span>
              </div>

              <div className="space-y-1">
                {loadingArticles ? (
                  [...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 animate-pulse">
                      <div className="w-8 h-8 rounded bg-gray-800" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-800 rounded w-3/4" />
                        <div className="h-2 bg-gray-800 rounded w-1/2" />
                      </div>
                    </div>
                  ))
                ) : topArticles.length === 0 ? (
                  <div className="text-center py-4 text-sm text-gray-500">
                    Belum ada data artikel
                  </div>
                ) : (
                  topArticles.map((article) => (
                    <div
                      key={article.id}
                      className="asset-item cursor-pointer"
                      onClick={() => router.push(`/${article.slug}`)}
                    >
                      <div className="asset-left">
                        <div className="asset-icon">
                          <span className="text-lg">{article.icon}</span>
                        </div>
                        <div className="asset-info">
                          <span className="asset-name line-clamp-1">{article.title}</span>
                          <span className="asset-symbol">{article.category}</span>
                        </div>
                      </div>
                      <div className="asset-right">
                        <div className="asset-price text-xs">
                          {article.views.toLocaleString()} views
                        </div>
                        <div className={`asset-change ${Number(article.change) >= 0 ? 'asset-change-positive' : 'asset-change-negative'}`}>
                          {Number(article.change) >= 0 ? '+' : ''}{article.change}%
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>

          <div className="col-span-12 lg:col-span-9 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="portfolio-grid"
            >
              {portfolioItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="portfolio-card">
                    <div className="portfolio-card-header">
                      <div className="portfolio-card-info">
                        <span className="portfolio-card-label">{item.name}</span>
                        <span className="portfolio-card-pair">{item.symbol}</span>
                      </div>
                    </div>
                    <div className="portfolio-card-value">{item.value}</div>
                    <div className="portfolio-card-footer">
                      <span className="portfolio-card-period">vs Last Week</span>
                      <span className={`portfolio-card-change ${item.positive ? 'change-positive' : 'change-negative'}`}>
                        {item.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {item.change}
                      </span>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="chart-card"
            >
              <div className="chart-header">
                <div className="chart-left">
                  <span className="chart-label">Portfolio Value</span>
                  <div className="chart-value">
                    {formatCurrency(stats?.totalSpending || 0)}
                  </div>
                  <div className="chart-change-wrapper">
                    <span className="chart-change">
                      <TrendingUp className="w-4 h-4" />
                      +31% vs Last 24 hours
                    </span>
                  </div>
                </div>
                <div className="chart-tabs">
                  {['12H', '2H', '1D', '7D', '1M', '1Y'].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setChartTimeframe(tf)}
                      className={chartTimeframe === tf ? 'chart-tab-active' : 'chart-tab'}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div className="chart-container">
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                >
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(34, 197, 94)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="rgb(34, 197, 94)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={chartAreaPath} fill="url(#chartGradient)" />
                  <path d={chartPath} stroke="rgb(34, 197, 94)" strokeWidth="0.5" fill="none" />
                </svg>

                {chartData.length > 0 && (
                  <div className="absolute top-1/2 right-1/4 bg-gray-900/95 border border-gray-800 rounded-xl px-4 py-3 shadow-2xl backdrop-blur-xl">
                    <div className="tooltip-date">
                      {chartData[chartData.length - 1]?.date || 'June 2026'}
                    </div>
                    <div className="tooltip-value">
                      {formatCurrency(chartData[chartData.length - 1]?.value || 0)}
                    </div>
                    <div className="tooltip-change">
                      <TrendingUp className="w-3 h-3" />
                      +{chartData[chartData.length - 1]?.change || 0}%
                    </div>
                  </div>
                )}
              </div>

              <div className="chart-x-axis">
                {chartData.map((d, i) => (
                  <span key={i} className="chart-x-label">{d.label}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="transactions-card"
            >
              <div className="transactions-header">
                <h3 className="transactions-title">Recent transactions</h3>
                <div className="transactions-controls">
                  <div className="transactions-search">
                    <Search className="transactions-search-icon" />
                    <input
                      type="text"
                      placeholder="Search"
                      className="transactions-search-input"
                    />
                  </div>
                  <div className="transactions-tabs">
                    {['1D', '7D', '1M', '1Y'].map((tf) => (
                      <button
                        key={tf}
                        onClick={() => setTableTimeframe(tf)}
                        className={tableTimeframe === tf ? 'transactions-tab-active' : 'transactions-tab'}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                  <div className="transactions-timeframe">
                    <button className="transactions-timeframe-btn">
                      {tableTimeframe}
                      <Filter className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="table-container">
                <div className="table-header">
                  <div className="table-row-header">
                    <div className="table-cell-header" style={{ width: '40px' }}>
                      <input type="checkbox" className="cell-checkbox" />
                    </div>
                    <div className="table-cell-header sortable" style={{ flex: 1 }}>
                      Assets
                    </div>
                    <div className="table-cell-header sortable" style={{ width: '120px' }}>
                      Price
                    </div>
                    <div className="table-cell-header sortable" style={{ width: '100px' }}>
                      24h Change
                    </div>
                    <div className="table-cell-header sortable" style={{ width: '100px' }}>
                      7d Change
                    </div>
                    <div className="table-cell-header sortable" style={{ width: '140px' }}>
                      Volume (24h)
                    </div>
                    <div className="table-cell-header" style={{ width: '120px' }}>
                      24h Trend
                    </div>
                    <div className="table-cell-header sortable" style={{ width: '140px' }}>
                      Market Cap
                    </div>
                  </div>
                </div>

                <div className="table-body">
                  {stats?.recentOrders?.map((order) => {
                    const isPositive = order.status === 'paid';
                    const change24h = isPositive ? 34.5 : -28.9;
                    const change7d = isPositive ? 29.8 : -31.2;
                    const volume = `$${(Math.random() * 50000).toFixed(1)}B`;
                    const marketCap = `$${(Math.random() * 100000).toFixed(1)}T`;

                    return (
                      <div key={order.id} className="table-row">
                        <div className="table-cell" style={{ width: '40px' }}>
                          <input type="checkbox" className="cell-checkbox" />
                        </div>
                        <div className="table-cell cell-asset" style={{ flex: 1 }}>
                          <div className="cell-asset-icon bg-gradient-to-br from-green-500 to-emerald-600">
                            <ShoppingCart className="w-5 h-5 text-white" />
                          </div>
                          <div className="cell-asset-info">
                            <span className="cell-asset-name">{order.order_number}</span>
                            <span className="cell-asset-symbol">
                              {order.payment_method || 'Unknown'}
                            </span>
                          </div>
                        </div>
                        <div className="table-cell cell-price" style={{ width: '120px' }}>
                          {formatCurrency(order.total_amount_idr)}
                        </div>
                        <div className={`table-cell cell-change ${isPositive ? 'change-positive' : 'change-negative'}`} style={{ width: '100px' }}>
                          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {change24h >= 0 ? '+' : ''}{change24h}%
                        </div>
                        <div className={`table-cell cell-change ${change7d >= 0 ? 'change-positive' : 'change-negative'}`} style={{ width: '100px' }}>
                          {change7d >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {change7d >= 0 ? '+' : ''}{change7d}%
                        </div>
                        <div className="table-cell cell-volume" style={{ width: '140px' }}>
                          {volume}
                        </div>
                        <div className="table-cell cell-trend" style={{ width: '120px' }}>
                          <svg viewBox="0 0 100 100" className="trend-sparkline" preserveAspectRatio="none">
                            <polyline
                              points={generateSparkline(isPositive)}
                              className={isPositive ? 'sparkline-up' : 'sparkline-down'}
                              fill="none"
                              strokeWidth="2"
                            />
                          </svg>
                        </div>
                        <div className="table-cell cell-market-cap" style={{ width: '140px' }}>
                          {marketCap}
                        </div>
                      </div>
                    );
                  })}

                  {(!stats?.recentOrders || stats.recentOrders.length === 0) && (
                    <div className="empty-state">
                      <FileText className="empty-icon" />
                      <p className="empty-title">No recent transactions</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <SubscriptionList subscriptions={stats?.activeSubscriptionsList || []} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                <InvoiceList invoices={stats?.invoices || []} />
              </motion.div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <BillingHistory entries={stats?.billingHistory || []} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                <TaxInfo totalTaxCollected={(stats?.totalSpending || 0) * 0.11} />
              </motion.div>
            </div>

            {lastUpdated && (
              <div className="mt-8 text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Last updated: {lastUpdated.toLocaleTimeString('id-ID')}</span>
                {profile?.two_factor_enabled && (
                  <span className="ml-2 inline-flex items-center gap-1 text-green-500">
                    <ShieldCheck className="w-3 h-3" />
                    2FA Enabled
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}