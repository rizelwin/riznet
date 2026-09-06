'use client';

import { useState, useEffect, useCallback } from 'react';
import { 
  Package, 
  Search, 
  Download, 
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  TrendingDown,
  DollarSign,
  ArrowUpDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: string;
  current_period_start: string;
  current_period_end: string;
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
  user_email?: string;
  user_name?: string;
  plan_name?: string;
  plan_slug?: string;
  price_idr?: number;
}

export default function SubscriptionsClient() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    expired: 0,
    cancelled: 0,
    mrr: 0,
    arr: 0,
    churnRate: 0,
  });

  const loadSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = getSupabaseBrowserClient();
      
      const { data, error } = await supabase
        .from('user_subscriptions')
        .select(`
          *,
          profiles!user_id (email, full_name),
          subscription_plans!plan_id (name, slug, price_idr)
        `)
        .order(sortBy, { ascending: sortOrder === 'asc' });

      if (error) throw error;

      const mapped: Subscription[] = (data || []).map((sub: any) => ({
        ...sub,
        user_email: sub.profiles?.email,
        user_name: sub.profiles?.full_name,
        plan_name: sub.subscription_plans?.name,
        plan_slug: sub.subscription_plans?.slug,
        price_idr: sub.subscription_plans?.price_idr,
      }));

      setSubscriptions(mapped);
      calculateStats(mapped);
    } catch (error: any) {
      console.error('Failed to load subscriptions:', error);
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
    }
  }, [sortBy, sortOrder]);

  useEffect(() => {
    loadSubscriptions();
  }, [loadSubscriptions]);

  const calculateStats = (subs: Subscription[]) => {
    const total = subs.length;
    const active = subs.filter(s => s.status === 'active').length;
    const expired = subs.filter(s => s.status === 'expired').length;
    const cancelled = subs.filter(s => s.status === 'cancelled').length;
    
    const mrr = subs
      .filter(s => s.status === 'active')
      .reduce((sum, s) => sum + (s.price_idr || 0), 0);
    
    const arr = mrr * 12;
    const churnRate = total > 0 ? ((cancelled + expired) / total) * 100 : 0;

    setStats({ total, active, expired, cancelled, mrr, arr, churnRate });
  };

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = 
      sub.user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.user_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.plan_name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors";
    switch (status) {
      case 'active':
        return <span className={`${baseClasses} bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400`}><CheckCircle2 className="h-3 w-3 mr-1" />Active</span>;
      case 'past_due':
        return <span className={`${baseClasses} bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400`}><AlertCircle className="h-3 w-3 mr-1" />Past Due</span>;
      case 'cancelled':
        return <span className={`${baseClasses} bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400`}><XCircle className="h-3 w-3 mr-1" />Cancelled</span>;
      case 'expired':
        return <span className={`${baseClasses} bg-gray-500/10 text-gray-600 border-gray-500/20 dark:text-gray-400`}><Clock className="h-3 w-3 mr-1" />Expired</span>;
      default:
        return <span className={`${baseClasses} bg-transparent text-foreground border-border`}>{status}</span>;
    }
  };

  const handleStatusChange = async (subId: string, newStatus: string) => {
    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase
        .from('user_subscriptions')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', subId);

      if (error) throw error;
      
      toast.success(`Subscription ${newStatus} updated`);
      loadSubscriptions();
    } catch (error) {
      console.error('Failed to update status:', error);
      toast.error('Failed to update status');
    }
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'User', 'Email', 'Plan', 'Status', 'Price', 'Start', 'End', 'Created'].join(','),
      ...filteredSubscriptions.map(s => [
        s.id,
        `"${(s.user_name || '').replace(/"/g, '""')}"`,
        `"${(s.user_email || '').replace(/"/g, '""')}"`,
        `"${(s.plan_name || '').replace(/"/g, '""')}"`,
        s.status,
        s.price_idr || 0,
        s.current_period_start,
        s.current_period_end,
        s.created_at,
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subscriptions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Subscriptions</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Package className="h-8 w-8 text-indigo-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">MRR</p>
                <p className="text-2xl font-bold">{formatCurrency(stats.mrr)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Churn Rate</p>
                <p className="text-2xl font-bold">{stats.churnRate.toFixed(1)}%</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Subscription Management
            </span>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by user, email, or plan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="past_due">Past Due</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created_at">Created Date</SelectItem>
                <SelectItem value="current_period_end">Expiry Date</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">User</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Plan</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Price</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Period End</th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Auto Renew</th>
                  <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {filteredSubscriptions.map((sub) => (
                  <tr key={sub.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                    <td className="p-4 align-middle">
                      <div>
                        <div className="font-medium">{sub.user_name || 'N/A'}</div>
                        <div className="text-sm text-muted-foreground">{sub.user_email}</div>
                      </div>
                    </td>
                    <td className="p-4 align-middle">
                      <div className="font-medium">{sub.plan_name}</div>
                      <div className="text-sm text-muted-foreground">{sub.plan_slug}</div>
                    </td>
                    <td className="p-4 align-middle">{getStatusBadge(sub.status)}</td>
                    <td className="p-4 align-middle font-medium">{formatCurrency(sub.price_idr || 0)}</td>
                    <td className="p-4 align-middle text-sm">
                      {new Date(sub.current_period_end).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="p-4 align-middle">
                      <Badge variant={sub.auto_renew ? 'default' : 'secondary'}>
                        {sub.auto_renew ? 'Yes' : 'No'}
                      </Badge>
                    </td>
                    <td className="p-4 align-middle text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleStatusChange(sub.id, 'active')}>
                            <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" /> Set Active
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(sub.id, 'cancelled')}>
                            <XCircle className="h-4 w-4 mr-2 text-red-500" /> Cancel
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(sub.id, 'expired')}>
                            <Clock className="h-4 w-4 mr-2 text-gray-500" /> Expire
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredSubscriptions.length === 0 && !loading && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No subscriptions found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}