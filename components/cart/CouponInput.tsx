'use client';

import { useState } from 'react';
import { Tag, Check, X } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface CouponInputProps {
  onApply: (code: string) => void;
  appliedCoupon?: string;
  onRemove?: () => void;
}

export function CouponInput({ onApply, appliedCoupon, onRemove }: CouponInputProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleApply = () => {
    if (!code.trim()) {
      setError('Masukkan kode kupon');
      return;
    }
    setError('');
    onApply(code);
  };

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-green-400" />
          <span className="text-sm text-green-300 font-mono">{appliedCoupon}</span>
        </div>
        <button onClick={onRemove} className="text-zinc-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Kode kupon"
            className="w-full pl-10 pr-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <Button variant="outline" size="sm" onClick={handleApply}>
          Apply
        </Button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}