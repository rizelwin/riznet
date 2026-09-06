'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, CreditCard, CheckCircle2, XCircle } from 'lucide-react';

interface BillingEntry {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  payment_method: string;
}

interface BillingHistoryProps {
  entries?: BillingEntry[];
}

export function BillingHistory({ entries = [] }: BillingHistoryProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-500/10';
      case 'failed':
        return 'bg-red-500/10';
      case 'pending':
      default:
        return 'bg-yellow-500/10';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600';
      case 'failed':
        return 'text-red-600';
      case 'pending':
      default:
        return 'text-yellow-600';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Billing History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No billing history</p>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getStatusColor(entry.status)}`}>
                    {entry.status === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : entry.status === 'failed' ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <CreditCard className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{entry.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(entry.date).toLocaleDateString('id-ID')} • {entry.payment_method}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${getStatusTextColor(entry.status)}`}>
                    {formatCurrency(entry.amount)}
                  </p>
                  <Badge 
                    variant="outline" 
                    className={`text-xs capitalize ${
                      entry.status === 'success' 
                        ? 'border-green-500/20 text-green-600' 
                        : entry.status === 'failed'
                        ? 'border-red-500/20 text-red-600'
                        : 'border-yellow-500/20 text-yellow-600'
                    }`}
                  >
                    {entry.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}