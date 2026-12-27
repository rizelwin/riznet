'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { PaymentStatus } from './PaymentStatus';
import { InvoiceDownload } from './InvoiceDownload';

interface Order {
  id: string;
  order_number: string;
  status: string;
  total_amount_usd: number;
  total_amount_idr: number;
  currency: string;
  payment_method: string;
  payment_gateway_ref: string;
  created_at: string;
  updated_at: string;
  user_name?: string;
  user_email?: string;
}

interface OrderDetailsProps {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDetails({ order, open, onOpenChange }: OrderDetailsProps) {
  const formatCurrency = (amount: number, currency: string = 'IDR') => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const fields = [
    { label: 'Order Number', value: order.order_number },
    { label: 'Customer', value: order.user_name || 'N/A' },
    { label: 'Email', value: order.user_email || 'N/A' },
    { label: 'Status', value: <PaymentStatus status={order.status} /> },
    { label: 'Amount (USD)', value: formatCurrency(order.total_amount_usd || 0, 'USD') },
    { label: 'Amount (IDR)', value: formatCurrency(order.total_amount_idr || 0, 'IDR') },
    { label: 'Payment Method', value: order.payment_method || 'N/A' },
    { label: 'Gateway Reference', value: order.payment_gateway_ref || 'N/A' },
    { label: 'Created', value: new Date(order.created_at).toLocaleString('id-ID') },
    { label: 'Updated', value: new Date(order.updated_at).toLocaleString('id-ID') },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Order Details</DialogTitle>
          <DialogDescription>
            Order #{order.order_number}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          {fields.map((field, i) => (
            <div key={i}>
              <p className="text-sm text-muted-foreground">{field.label}</p>
              <p className="font-medium">{field.value}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-3">
          <InvoiceDownload order={order} />
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
