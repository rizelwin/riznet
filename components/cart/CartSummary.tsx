'use client';

import { Button } from '@/components/common/Button';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface CartSummaryProps {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

export function CartSummary({ subtotal, discount, tax, total }: CartSummaryProps) {
  const formatPrice = (price: number) => 
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sticky top-24 shadow-sm">
      <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
        Ringkasan Pesanan
      </h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">Subtotal</span>
          <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Diskon</span>
            <span className="font-medium text-green-600 dark:text-green-400 tabular-nums">-{formatPrice(discount)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">Pajak (11%)</span>
          <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">{formatPrice(tax)}</span>
        </div>
        
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-4 flex justify-between items-center">
          <span className="font-bold text-zinc-900 dark:text-white text-base">Total Tagihan</span>
          <span className="text-2xl font-extrabold text-[#00d4aa] tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>

      <Button className="w-full h-12 text-base font-bold bg-[#00d4aa] hover:bg-[#00b894] text-black border-0 shadow-lg shadow-[#00d4aa]/20 transition-all">
        Proceed to Checkout <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
      
      <div className="flex items-center justify-center gap-2 mt-4 text-xs text-zinc-500 dark:text-zinc-400">
        <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
        <span>Secure checkout • SSL encrypted</span>
      </div>
    </div>
  );
}