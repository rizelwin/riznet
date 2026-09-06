'use client';

import { useState } from 'react';
import { CreditCard, Copy, Check, Smartphone, Wallet, Building2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';

interface PaymentMethodProps {
  amount: number;
  onPaymentConfirm: (method: string) => void;
}

export function PaymentMethod({ amount, onPaymentConfirm }: PaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [copied, setCopied] = useState<string | null>(null);

  const methods = [
    {
      id: 'ovo',
      name: 'OVO',
      number: '0822-5766-0240',
      holder: 'Rizelwinhaner',
      icon: Smartphone,
      color: 'text-purple-400 bg-purple-500/10',
    },
    {
      id: 'gopay',
      name: 'GoPay',
      number: '0822-5766-0240',
      holder: 'Rizelwinhaner',
      icon: Wallet,
      color: 'text-green-400 bg-green-500/10',
    },
    {
      id: 'bca',
      name: 'BCA',
      number: '*******',
      holder: 'Rizelwinhaner',
      icon: Building2,
      color: 'text-blue-400 bg-blue-500/10',
    },
    {
      id: 'mandiri',
      name: 'Mandiri',
      number: '********',
      holder: 'Rizelwinhaner',
      icon: Building2,
      color: 'text-yellow-400 bg-yellow-500/10',
    },
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text.replace(/-/g, ''));
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const selected = methods.find((m) => m.id === selectedMethod);

  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#00d4aa]" />
          Pilih Metode Pembayaran
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl">
          <p className="text-sm text-zinc-400 mb-1">Total Pembayaran</p>
          <p className="text-3xl font-bold text-white">
            Rp {amount.toLocaleString('id-ID')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedMethod === method.id
                  ? 'border-[#00d4aa] bg-[#00d4aa]/5'
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg ${method.color} flex items-center justify-center mb-2`}>
                <method.icon className="w-5 h-5" />
              </div>
              <p className="font-semibold text-white text-sm">{method.name}</p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="p-4 bg-zinc-950/50 border border-zinc-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 mb-1">{selected.name} Number</p>
                <p className="text-xl font-mono font-bold text-white">{selected.number}</p>
                <p className="text-xs text-zinc-400">a.n. {selected.holder}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(selected.number, selected.id)}
              >
                {copied === selected.id ? (
                  <>
                    <Check className="w-3 h-3 mr-1" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 mr-1" /> Copy
                  </>
                )}
              </Button>
            </div>
            <div className="pt-3 border-t border-zinc-800">
              <p className="text-xs text-zinc-400 mb-3">
                Transfer sesuai nominal ke nomor di atas, lalu klik tombol di bawah
              </p>
              <Button
                className="w-full"
                size="lg"
                onClick={() => onPaymentConfirm(selected.name)}
              >
                Saya Sudah Bayar
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}