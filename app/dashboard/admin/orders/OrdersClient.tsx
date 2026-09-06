// filepath: app/dashboard/admin/orders/OrdersClient.tsx
'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  Search, 
  Download, 
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  DollarSign,
  Eye,
  Trash2,
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  CreditCard,
  RefreshCw,
  Calendar,
  Filter,
  FileText,
  Users,
  Package,
  Ban,
  Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { PageHeader } from '../../_components/layout/PageHeader';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: 'pending' | 'processing' | 'paid' | 'failed' | 'refunded' | 'cancelled';
  total_amount_usd: number;
  total_amount_idr: number;
  currency: string;
  payment_method: string;
  payment_gateway_ref: string;
  items_count?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
  paid_at?: string;
  user_email?: string;
  user_name?: string;
  user_phone?: string;
}

interface OrderStats {
  total: number;
  pending: number;
  processing: number;
  paid: number;
  failed: number;
  refunded: number;
  cancelled: number;
  totalRevenue: number;
  avgOrderValue: number;
  conversionRate: number;
}


const ORDER_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20', icon: Clock },
  { value: 'processing', label: 'Processing', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: AlertCircle },
  { value: 'paid', label: 'Paid', color: 'bg-green-500/10 text-green-600 border-green-500/20', icon: CheckCircle2 },
  { value: 'failed', label: 'Failed', color: 'bg-red-500/10 text-red-600 border-red-500/20', icon: XCircle },
  { value: 'refunded', label: 'Refunded', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20', icon: TrendingDown },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-gray-500/10 text-gray-600 border-gray-500/20', icon: Ban },
];

const ITEMS_PER_PAGE = 10;

export default function OrdersClient() {
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  const [stats, setStats] = useState<OrderStats>({
    total: 0,
    pending: 0,
    processing: 0,
    paid: 0,
    failed: 0,
    refunded: 0,
    cancelled: 0,
    totalRevenue: 0,
    avgOrderValue: 0,
    conversionRate: 0,
  });


  const loadOrders = useCallback(async (showRefreshToast = false) => {
    try {
      if (showRefreshToast) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      
      let query = supabase
        .from('orders')
        .select(`
          *,
          profiles:user_id (email, full_name, phone)
        `)
        .order(sortBy, { ascending: sortOrder === 'asc' });

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      if (dateFrom) {
        query = query.gte('created_at', new Date(dateFrom).toISOString());
      }
      if (dateTo) {
        const endDate = new Date(dateTo);
        endDate.setHours(23, 59, 59, 999);
        query = query.lte('created_at', endDate.toISOString());
      }

      const { data, error } = await query;

      if (error) throw error;

      const mapped: Order[] = (data || []).map((order: any) => ({
        ...order,
        user_email: order.profiles?.email,
        user_name: order.profiles?.full_name,
        user_phone: order.profiles?.phone,
      }));

      setOrders(mapped);
      calculateStats(mapped);
      
      if (showRefreshToast) {
        toast.success('Data berhasil diperbarui');
      }
    } catch (error: any) {
      console.error('[OrdersClient] Failed to load orders:', error);
      toast.error('Gagal memuat data pesanan', {
        description: error.message || 'Unknown error',
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [supabase, statusFilter, dateFrom, dateTo, sortBy, sortOrder]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const calculateStats = (ords: Order[]) => {
    const total = ords.length;
    const pending = ords.filter(o => o.status === 'pending').length;
    const processing = ords.filter(o => o.status === 'processing').length;
    const paid = ords.filter(o => o.status === 'paid').length;
    const failed = ords.filter(o => o.status === 'failed').length;
    const refunded = ords.filter(o => o.status === 'refunded').length;
    const cancelled = ords.filter(o => o.status === 'cancelled').length;
    
    const totalRevenue = ords
      .filter(o => o.status === 'paid')
      .reduce((sum, o) => sum + (o.total_amount_idr || 0), 0);
    
    const avgOrderValue = paid > 0 ? totalRevenue / paid : 0;
    const conversionRate = total > 0 ? (paid / total) * 100 : 0;

    setStats({ 
      total, 
      pending, 
      processing, 
      paid, 
      failed, 
      refunded, 
      cancelled,
      totalRevenue, 
      avgOrderValue,
      conversionRate: Math.round(conversionRate * 10) / 10,
    });
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        order.order_number.toLowerCase().includes(query) ||
        order.user_email?.toLowerCase().includes(query) ||
        order.user_name?.toLowerCase().includes(query) ||
        order.payment_method?.toLowerCase().includes(query);
      
      return matchesSearch;
    });
  }, [orders, searchQuery]);

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredOrders.slice(startIndex, endIndex);
  }, [filteredOrders, currentPage]);

  const totalPages = Math.ceil(filteredOrders.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, dateFrom, dateTo]);


  const handleRefresh = () => {
    loadOrders(true);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const updates: any = { 
        status: newStatus, 
        updated_at: new Date().toISOString() 
      };

      if (newStatus === 'paid') {
        updates.paid_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('orders')
        .update(updates)
        .eq('id', orderId);

      if (error) throw error;
      
      const statusLabel = ORDER_STATUSES.find(s => s.value === newStatus)?.label || newStatus;
      toast.success(`Status pesanan berhasil diubah menjadi ${statusLabel}`);
      loadOrders();
    } catch (error: any) {
      console.error('[OrdersClient] Failed to update status:', error);
      toast.error('Gagal mengubah status pesanan');
    }
  };

  const handleDeleteOrder = async () => {
    if (!orderToDelete) return;

    try {
      setDeletingId(orderToDelete.id);
      
      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderToDelete.id);

      if (error) throw error;
      
      toast.success('Pesanan berhasil dihapus');
      setShowDeleteDialog(false);
      setOrderToDelete(null);
      loadOrders();
    } catch (error: any) {
      console.error('[OrdersClient] Failed to delete order:', error);
      toast.error('Gagal menghapus pesanan');
    } finally {
      setDeletingId(null);
    }
  };

  const handleExport = () => {
    try {
      const headers = [
        'Order Number',
        'Customer Name',
        'Customer Email',
        'Status',
        'Amount (IDR)',
        'Amount (USD)',
        'Payment Method',
        'Gateway Reference',
        'Created At',
        'Paid At'
      ];

      const rows = filteredOrders.map(o => [
        o.order_number,
        `"${(o.user_name || '').replace(/"/g, '""')}"`,
        o.user_email || '',
        o.status,
        o.total_amount_idr || 0,
        o.total_amount_usd || 0,
        o.payment_method || '',
        o.payment_gateway_ref || '',
        format(new Date(o.created_at), 'yyyy-MM-dd HH:mm:ss'),
        o.paid_at ? format(new Date(o.paid_at), 'yyyy-MM-dd HH:mm:ss') : ''
      ].join(','));

      const csv = [headers.join(','), ...rows].join('\n');

      const bom = '\uFEFF';
      const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orders-${format(new Date(), 'yyyy-MM-dd-HH-mm-ss')}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast.success(`Berhasil mengekspor ${filteredOrders.length} pesanan`);
    } catch (error: any) {
      console.error('[OrdersClient] Export failed:', error);
      toast.error('Gagal mengekspor data');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setDateFrom('');
    setDateTo('');
    setSortBy('created_at');
    setSortOrder('desc');
  };


  const formatCurrency = (amount: number, currency: 'IDR' | 'USD' = 'IDR') => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const config = ORDER_STATUSES.find(s => s.value === status) || ORDER_STATUSES[0];
    const Icon = config.icon;
    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }


  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <PageHeader
        title="Manajemen Pesanan"
        description="Kelola dan pantau semua pesanan pelanggan"
        icon={<ShoppingCart className="h-6 w-6 text-indigo-500" />}
        badge={`${stats.total} pesanan`}
        badgeVariant="default"
        actions={
          <div className="flex items-center gap-2">
            <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pesanan</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stats.pending} pending
                  </p>
                </div>
                <ShoppingCart className="h-8 w-8 text-indigo-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pendapatan</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalRevenue)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stats.paid} pesanan dibayar
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-emerald-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rata-rata Pesanan</p>
                  <p className="text-2xl font-bold text-blue-600">{formatCurrency(stats.avgOrderValue)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Per pesanan
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.conversionRate}%</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stats.failed} gagal
                  </p>
                </div>
                <CreditCard className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari nomor pesanan, nama, atau email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                {ORDER_STATUSES.map(status => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div>
              <Label className="text-xs text-muted-foreground">Dari Tanggal</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Sampai Tanggal</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="created_at">Tanggal Dibuat</SelectItem>
                  <SelectItem value="total_amount_idr">Jumlah</SelectItem>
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
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Daftar Pesanan</CardTitle>
              <CardDescription>
                Menampilkan {paginatedOrders.length} dari {filteredOrders.length} pesanan
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Tidak ada pesanan ditemukan</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-medium">Order #</th>
                      <th className="text-left py-3 px-4 text-sm font-medium">Customer</th>
                      <th className="text-left py-3 px-4 text-sm font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium">Jumlah</th>
                      <th className="text-left py-3 px-4 text-sm font-medium">Pembayaran</th>
                      <th className="text-left py-3 px-4 text-sm font-medium">Tanggal</th>
                      <th className="text-right py-3 px-4 text-sm font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {paginatedOrders.map((order, i) => (
                        <motion.tr
                          key={order.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ delay: i * 0.02 }}
                          className="border-b hover:bg-accent/50"
                        >
                          <td className="py-3 px-4 font-mono text-sm font-semibold">
                            {order.order_number}
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium">{order.user_name || 'N/A'}</div>
                              <div className="text-sm text-muted-foreground">{order.user_email}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(order.status)}</td>
                          <td className="py-3 px-4 font-medium">
                            {formatCurrency(order.total_amount_idr || 0)}
                          </td>
                          <td className="py-3 px-4 text-sm">{order.payment_method || 'N/A'}</td>
                          <td className="py-3 px-4 text-sm">
                            {format(new Date(order.created_at), 'dd MMM yyyy', { locale: id })}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                                  <Eye className="h-4 w-4 mr-2" /> Lihat Detail
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'paid')}>
                                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-600" /> Tandai Dibayar
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'processing')}>
                                  <AlertCircle className="h-4 w-4 mr-2 text-blue-600" /> Proses
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'refunded')}>
                                  <TrendingDown className="h-4 w-4 mr-2 text-purple-600" /> Refund
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={() => {
                                    setOrderToDelete(order);
                                    setShowDeleteDialog(true);
                                  }}
                                  className="text-red-600 focus:text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" /> Hapus
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <p className="text-sm text-muted-foreground">
                    Halaman {currentPage} dari {totalPages}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Sebelumnya
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNum = i + 1;
                        return (
                          <Button
                            key={pageNum}
                            variant={currentPage === pageNum ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                            className="w-9 h-9 p-0"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Berikutnya
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Detail Pesanan
            </DialogTitle>
            <DialogDescription>
              Order #{selectedOrder?.order_number}
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Customer</p>
                  <p className="font-medium">{selectedOrder.user_name || 'N/A'}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.user_email}</p>
                  {selectedOrder.user_phone && (
                    <p className="text-sm text-muted-foreground">{selectedOrder.user_phone}</p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  {getStatusBadge(selectedOrder.status)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Jumlah (IDR)</p>
                  <p className="text-2xl font-bold">{formatCurrency(selectedOrder.total_amount_idr || 0)}</p>
                </div>
                {selectedOrder.total_amount_usd > 0 && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Jumlah (USD)</p>
                    <p className="text-2xl font-bold">{formatCurrency(selectedOrder.total_amount_usd, 'USD')}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Metode Pembayaran</p>
                  <p className="font-medium">{selectedOrder.payment_method || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Gateway Reference</p>
                  <p className="font-medium text-sm font-mono">{selectedOrder.payment_gateway_ref || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tanggal Dibuat</p>
                  <p className="font-medium">
                    {format(new Date(selectedOrder.created_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Terakhir Update</p>
                  <p className="font-medium">
                    {format(new Date(selectedOrder.updated_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                {selectedOrder.paid_at && (
                  <div>
                    <p className="text-xs text-muted-foreground">Tanggal Dibayar</p>
                    <p className="font-medium">
                      {format(new Date(selectedOrder.paid_at), 'dd MMMM yyyy, HH:mm', { locale: id })}
                    </p>
                  </div>
                )}
              </div>

              {selectedOrder.notes && (
                <div>
                  <p className="text-sm font-semibold mb-2">Catatan</p>
                  <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    {selectedOrder.notes}
                  </p>
                </div>
              )}

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                  Tutup
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button>
                      Ubah Status
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {ORDER_STATUSES.map(status => (
                      <DropdownMenuItem
                        key={status.value}
                        onClick={() => {
                          handleStatusChange(selectedOrder.id, status.value);
                          setSelectedOrder(null);
                        }}
                      >
                        <status.icon className="h-4 w-4 mr-2" />
                        {status.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Pesanan?</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus pesanan #{orderToDelete?.order_number}? 
              Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={!!deletingId}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteOrder}
              disabled={!!deletingId}
              className="bg-red-600 hover:bg-red-700"
            >
              {deletingId === orderToDelete?.id ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}