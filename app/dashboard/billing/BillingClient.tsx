'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  CreditCard,
  FileText,
  Download,
  Receipt,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PageHeader } from '../_components/layout/PageHeader';
import { InvoiceList } from '@/components/dashboard/billing/InvoiceList';
import { BillingHistory } from '@/components/dashboard/billing/BillingHistory';
import { TaxInfo } from '@/components/dashboard/billing/TaxInfo';

interface BillingStats {
  totalSpent: number;
  totalInvoices: number;
  paidInvoices: number;
  pendingInvoices: number;
  totalTax: number;
}

export function BillingClient() {
  const router = useRouter();
  const { user } = useAuth();
  const [stats, setStats] = useState<BillingStats>({
    totalSpent: 0,
    totalInvoices: 0,
    paidInvoices: 0,
    pendingInvoices: 0,
    totalTax: 0,
  });
  const [invoices, setInvoices] = useState<any[]>([]);
  const [billingHistory, setBillingHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadBillingData();
  }, [user]);

  const loadBillingData = async () => {
    try {
      setLoading(true);
      const supabase = getSupabaseBrowserClient();
      
      const { data: invoicesData } = await supabase
        .from('invoices')
        .select('*')
        .eq('user_id', user!.id)
        .order('issued_at', { ascending: false });

      const { data: ordersData } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });

      const totalSpent = ordersData?.reduce((sum: number, o: any) => 
        sum + (o.status === 'paid' ? o.total_amount_idr || 0 : 0), 0) || 0;
      
      const paidInvoices = invoicesData?.filter((i: any) => i.status === 'paid').length || 0;
      const pendingInvoices = invoicesData?.filter((i: any) => i.status === 'open').length || 0;

      setStats({
        totalSpent,
        totalInvoices: invoicesData?.length || 0,
        paidInvoices,
        pendingInvoices,
        totalTax: totalSpent * 0.11,
      });

      setInvoices(invoicesData || []);
      setBillingHistory(ordersData?.map((o: any) => ({
        id: o.id,
        date: o.created_at,
        description: `Order #${o.order_number}`,
        amount: o.total_amount_idr,
        status: o.status === 'paid' ? 'success' : o.status === 'failed' ? 'failed' : 'pending',
        payment_method: o.payment_method || 'Unknown',
      })) || []);
    } catch (error) {
      console.error('Failed to load billing data:', error);
      toast.error('Failed to load billing data');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <PageHeader
        title="Billing & Pembayaran"
        description="Kelola invoice, riwayat pembayaran, dan informasi pajak"
        icon={<CreditCard className="h-6 w-6 text-emerald-500" />}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pengeluaran</p>
                  <p className="text-2xl font-bold">{formatCurrency(stats.totalSpent)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-emerald-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Invoice</p>
                  <p className="text-2xl font-bold">{stats.totalInvoices}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Invoice Dibayar</p>
                  <p className="text-2xl font-bold text-green-600">{stats.paidInvoices}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pajak (PPN)</p>
                  <p className="text-2xl font-bold">{formatCurrency(stats.totalTax)}</p>
                </div>
                <Receipt className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <InvoiceList invoices={invoices} />
        <BillingHistory entries={billingHistory} />
      </div>

      <TaxInfo totalTaxCollected={stats.totalTax} />
    </div>
  );
}