'use client';

import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertCircle, XCircle, Clock } from 'lucide-react';

interface SubscriptionStatusProps {
  status: string;
}

export function SubscriptionStatus({ status }: SubscriptionStatusProps) {
  switch (status) {
    case 'active':
      return (
        <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Active
        </Badge>
      );
    case 'past_due':
      return (
        <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
          <AlertCircle className="h-3 w-3 mr-1" />
          Past Due
        </Badge>
      );
    case 'cancelled':
      return (
        <Badge className="bg-red-500/10 text-red-600 border-red-500/20">
          <XCircle className="h-3 w-3 mr-1" />
          Cancelled
        </Badge>
      );
    case 'expired':
      return (
        <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20">
          <Clock className="h-3 w-3 mr-1" />
          Expired
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}
