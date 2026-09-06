'use client';

import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

interface Order {
  id: string;
  order_number: string;
  total_amount_idr: number;
  created_at: string;
  user_name?: string;
  user_email?: string;
}

interface InvoiceDownloadProps {
  order: Order;
}

export function InvoiceDownload({ order }: InvoiceDownloadProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleDownload = () => {
    const subtotal = order.total_amount_idr;
    const tax = subtotal * 0.11;
    const total = subtotal + tax;

    const invoiceContent = `
INVOICE
=======

Invoice Number: INV-${order.order_number}
Date: ${new Date(order.created_at).toLocaleDateString('id-ID')}

Bill To:
${order.user_name || 'N/A'}
${order.user_email || ''}

----------------------------------------
Description                    Amount
----------------------------------------
Service Subscription           ${formatCurrency(subtotal)}
----------------------------------------
Subtotal                       ${formatCurrency(subtotal)}
Tax (11%)                      ${formatCurrency(tax)}
----------------------------------------
TOTAL                          ${formatCurrency(total)}
----------------------------------------

Thank you for your business!
Riz.Net Official
    `.trim();

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${order.order_number}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Invoice downloaded');
  };

  return (
    <Button onClick={handleDownload}>
      <Download className="h-4 w-4 mr-2" />
      Download Invoice
    </Button>
  );
}