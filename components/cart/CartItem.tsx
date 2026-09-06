'use client';

import { X, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/common/Button';
import type { Product } from '@/data/products';

interface CartItemProps {
  product: Product;
  quantity: number;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({ product, quantity, onUpdateQuantity, onRemove }: CartItemProps) {
  const Icon = product.icon;

  return (
    <div className="group flex gap-4 p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl transition-all hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5">
      <div className={`w-20 h-20 rounded-lg bg-gradient-to-br ${product.gradient} flex items-center justify-center flex-shrink-0 shadow-inner`}>
        <Icon className="w-8 h-8 text-white drop-shadow-md" />
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-white truncate text-base">
              {product.name}
            </h3>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mt-0.5">
              {product.period}
            </p>
          </div>
          <button 
            onClick={onRemove} 
            className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
            aria-label="Remove item"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
            <button
              onClick={() => onUpdateQuantity(Math.max(1, quantity - 1))}
              className="p-1.5 bg-white dark:bg-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-600 rounded-md shadow-sm transition-all active:scale-95"
            >
              <Minus className="w-3 h-3 text-zinc-600 dark:text-zinc-300" />
            </button>
            <span className="text-sm font-bold text-zinc-900 dark:text-white w-8 text-center tabular-nums">
              {quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(quantity + 1)}
              className="p-1.5 bg-white dark:bg-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-600 rounded-md shadow-sm transition-all active:scale-95"
            >
              <Plus className="w-3 h-3 text-zinc-600 dark:text-zinc-300" />
            </button>
          </div>
          
          <p className="font-bold text-[#00d4aa] text-lg tabular-nums">
            {product.priceIDR}
          </p>
        </div>
      </div>
    </div>
  );
}