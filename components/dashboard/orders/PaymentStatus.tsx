'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Clock, XCircle, AlertCircle, TrendingDown } from 'lucide-react';

interface PaymentStatusProps {
  status: string;
}

export function PaymentStatus({ status }: PaymentStatusProps) {
  switch (status) {
    case 'paid':
      return (
        <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Paid
        </Badge>
      );
    case 'pending':
      return (
        <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>
      );
    case 'processing':
      return (
        <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
          <AlertCircle className="h-3 w-3 mr-1" />
          Processing
        </Badge>
      );
    case 'failed':
      return (
        <Badge className="bg-red-500/10 text-red-600 border-red-500/20">
          <XCircle className="h-3 w-3 mr-1" />
          Failed
        </Badge>
      );
    case 'refunded':
      return (
        <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">
          <TrendingDown className="h-3 w-3 mr-1" />
          Refunded
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}
