'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { Product } from '@/data/products';

interface OrderSummaryProps {
  items: { product: Product; quantity: number }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

export function OrderSummary({ items, subtotal, discount, tax, total }: OrderSummaryProps) {
  const formatPrice = (price: number) => `Rp ${price.toLocaleString('id-ID')}`;

  return (
    <Card variant="glass" className="sticky top-24">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <div className="flex-1 min-w-0 pr-2">
                <p className="text-white truncate">{item.product.name}</p>
                <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
              </div>
              <p className="text-zinc-300 font-medium">{formatPrice(item.product.priceValue * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Subtotal</span>
            <span className="text-white">{formatPrice(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Discount</span>
              <span className="text-green-400">-{formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Tax (11%)</span>
            <span className="text-white">{formatPrice(tax)}</span>
          </div>
          <div className="border-t border-zinc-800 pt-3 flex justify-between">
            <span className="font-semibold text-white">Total</span>
            <span className="text-xl font-bold text-[#00d4aa]">{formatPrice(total)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}