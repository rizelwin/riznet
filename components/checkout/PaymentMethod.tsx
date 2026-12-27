'use client';

import { useState } from 'react';
import { CreditCard, Copy, Check, Smartphone, Wallet, Building2, Info } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

interface PaymentMethodProps {
  amount: number;
  onPaymentConfirm: (method: string) => void;
}

interface PaymentMethodOption {
  id: string;
  name: string;
  number: string;
  masked: boolean;
  holder: string;
  icon: typeof Smartphone;
  color: string;
}

const methods: PaymentMethodOption[] = [
  {
    id: 'ovo',
    name: 'OVO',
    number: '082257660240'.replace(' ', ''),
    masked: false,
    holder: 'Rizelwinhaner',
    icon: Smartphone,
    color: 'text-purple-500 dark:text-purple-400 bg-purple-500/10',
  },
  {
    id: 'gopay',
    name: 'GoPay',
    number: '082257660240',
    masked: false,
    holder: 'Rizelwinhaner',
    icon: Wallet,
    color: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/10',
  },
  {
    id: 'bca',
    name: 'BCA',
    number: '',
    masked: true,
    holder: 'Rizelwinhaner',
    icon: Building2,
    color: 'text-blue-500 dark:text-blue-400 bg-blue-500/10',
  },
  {
    id: 'mandiri',
    name: 'Mandiri',
    number: '',
    masked: true,
    holder: 'Rizelwinhaner',
    icon: Building2,
    color: 'text-amber-500 dark:text-amber-400 bg-amber-500/10',
  },
];

function formatIDR(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PaymentMethod({ amount, onPaymentConfirm }: PaymentMethodProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (method: PaymentMethodOption) => {
    const ok = await copyToClipboard(method.number.replace(/[\s-]/g, ''));
    if (ok) {
      setCopied(method.id);
      setTimeout(() => setCopied(null), 2000);
    }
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
        <div className="p-5 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">Total Pembayaran</p>
          <p className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white tabular-nums">
            {formatIDR(amount)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {methods.map((method) => {
            const isActive = selectedMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setSelectedMethod(method.id)}
                aria-pressed={isActive}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4aa]/60 ${
                  isActive
                    ? 'border-[#00d4aa] bg-[#00d4aa]/5 ring-2 ring-[#00d4aa]/20 shadow-[0_4px_16px_rgba(0,212,170,0.12)]'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${method.color} flex items-center justify-center mb-3`}
                >
                  <method.icon className="w-5 h-5" />
                </div>
                <p className="font-semibold text-zinc-900 dark:text-white text-sm">{method.name}</p>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="p-4 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">
                  {selected.name} {selected.masked ? 'Account' : 'Number'}
                </p>

                {selected.masked ? (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Nomor lengkap {selected.name} dikonfirmasi via WhatsApp setelah kamu klik
                      tombol di bawah.
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-xl font-mono font-bold tracking-wide text-zinc-900 dark:text-white tabular-nums">
                      {selected.number}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      a.n. {selected.holder}
                    </p>
                  </>
                )}
              </div>

              {!selected.masked && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(selected)}
                  aria-label={`Salin nomor ${selected.name}`}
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
              )}
            </div>

            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                {selected.masked
                  ? 'Klik tombol di bawah, lalu konfirmasi transfer via WhatsApp.'
                  : 'Transfer sesuai nominal ke nomor di atas, lalu klik tombol di bawah.'}
              </p>
              <Button className="w-full" size="lg" onClick={() => onPaymentConfirm(selected.name)}>
                Saya Sudah Bayar
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
