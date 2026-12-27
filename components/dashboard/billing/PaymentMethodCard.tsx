'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CreditCard, Trash2, Star } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentMethod {
  id: string;
  type: string;
  provider: string;
  last_four: string;
  expiry_month: number;
  expiry_year: number;
  is_default: boolean;
}

interface PaymentMethodCardProps {
  method: PaymentMethod;
  onRemove?: (id: string) => void;
  onSetDefault?: (id: string) => void;
}

export function PaymentMethodCard({ method, onRemove, onSetDefault }: PaymentMethodCardProps) {
  const getCardIcon = () => {
    switch (method.provider?.toLowerCase()) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'gopay': return '🟢';
      case 'ovo': return '🟣';
      case 'dana': return '🔵';
      default: return '💳';
    }
  };

  const handleRemove = () => {
    if (confirm('Are you sure you want to remove this payment method?')) {
      onRemove?.(method.id);
      toast.success('Payment method removed');
    }
  };

  const handleSetDefault = () => {
    onSetDefault?.(method.id);
    toast.success('Default payment method updated');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className={method.is_default ? 'border-indigo-500' : ''}>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl">{getCardIcon()}</div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold capitalize">{method.provider || method.type}</p>
                  {method.is_default && (
                    <Badge className="bg-indigo-500/10 text-indigo-600 border-indigo-500/20">
                      <Star className="h-3 w-3 mr-1" />
                      Default
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  •••• {method.last_four} • Expires {method.expiry_month}/{method.expiry_year}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!method.is_default && (
                <Button variant="ghost" size="sm" onClick={handleSetDefault}>
                  Set Default
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={handleRemove}>
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
