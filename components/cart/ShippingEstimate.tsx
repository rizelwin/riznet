'use client';

import { useState } from 'react';
import { Truck, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function ShippingEstimate() {
  const [postalCode, setPostalCode] = useState('');
  const [estimate, setEstimate] = useState<{ price: number; days: string } | null>(null);

  const handleEstimate = () => {
    if (postalCode.length >= 4) {
      setEstimate({ price: 25000, days: '2-3 hari' });
    }
  };

  return (
    <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Truck className="w-4 h-4 text-[#00d4aa]" />
        <h4 className="text-sm font-semibold text-white">Estimasi Pengiriman</h4>
      </div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="Kode pos"
            className="w-full pl-10 pr-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
          />
        </div>
        <Button variant="outline" size="sm" onClick={handleEstimate}>
          Hitung
        </Button>
      </div>
      {estimate && (
        <div className="mt-3 p-3 bg-zinc-950/50 rounded-lg">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Ongkir</span>
            <span className="text-white font-semibold">Rp {estimate.price.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span>Estimasi</span>
            <span>{estimate.days}</span>
          </div>
        </div>
      )}
    </div>
  );
}