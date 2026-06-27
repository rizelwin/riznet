"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  X, Clock, Check, CreditCard, Copy, Download,
  Smartphone, Loader2, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface PaymentModalProps {
  planId: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface PaymentData {
  invoice_number: string;
  queue_number: string;
  reference: string;
  plan: string;
  amount: number;
  status: string;
  created_at: string;
}

export default function PaymentModal({ planId, onClose, onSuccess }: PaymentModalProps) {
  const [paymentStep, setPaymentStep] = useState<'form' | 'waiting' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [checkInterval, setCheckInterval] = useState<NodeJS.Timeout | null>(null);

  const generateInvoiceNumber = () => {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `INV/${year}${month}/${random}`;
  };

  const generateQueueNumber = () => {
    const queue = Math.floor(Math.random() * 9000) + 1000;
    return `Q-${queue}-${Date.now().toString().slice(-4)}`;
  };

  const getPlanAmount = (plan: string) => {
    switch (plan) {
      case 'pro': return 299000;
      case 'enterprise': return 999000;
      default: return 0;
    }
  };

  useEffect(() => {
    const invNum = generateInvoiceNumber();
    setPaymentData({
      invoice_number: invNum,
      queue_number: generateQueueNumber(),
      reference: `REF-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      plan: planId,
      amount: getPlanAmount(planId),
      status: 'pending',
      created_at: new Date().toISOString(),
    });

    return () => {
      if (checkInterval) clearInterval(checkInterval);
    };
  }, [planId]);

  useEffect(() => {
    if (paymentStep === 'waiting' && paymentData) {
      const interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/settings/check-payment?ref=${paymentData.reference}`);
          if (res.ok) {
            const data = await res.json();
            if (data.status === 'paid' || data.status === 'approved') {
              clearInterval(interval);
              setPaymentStep('success');
              onSuccess();
            }
          }
        } catch (error) {
          console.error("Error checking payment:", error);
        }
      }, 5000);

      setCheckInterval(interval);

      setTimeout(() => {
        clearInterval(interval);
        toast.info("Payment check timeout. Please contact support.");
      }, 15 * 60 * 1000);

      return () => clearInterval(interval);
    }
  }, [paymentStep, paymentData, onSuccess]);

  const handleConfirmPayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!paymentData) return;

    const formData = new FormData(e.currentTarget);
    
    setLoading(true);
    try {
      const response = await fetch('/api/settings/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoice_number: paymentData.invoice_number,
          queue_number: paymentData.queue_number,
          reference: paymentData.reference,
          plan: paymentData.plan,
          amount: paymentData.amount,
          sender_name: formData.get('sender_name'),
          sender_phone: formData.get('sender_phone'),
          payment_method: formData.get('payment_method'),
          notes: formData.get('notes'),
        }),
      });

      if (!response.ok) throw new Error((await response.json()).message);
      
      setPaymentStep('waiting');
      toast.success("Payment submitted! Waiting for verification...");
    } catch (error: any) {
      toast.error('Gagal membuat pembayaran', { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadInvoice = async () => {
  if (!paymentData) return;
  
  try {
    const response = await fetch('/api/settings/invoice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice-${paymentData.invoice_number.replace(/\//g, '-')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    toast.success('Invoice diunduh');
  } catch (error: any) {
    console.error("Download invoice error:", error);
    toast.error('Gagal mengunduh invoice', { 
      description: error.message 
    });
  }
};

  if (!paymentData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-zinc-800 transition-colors z-10"
        >
          <X className="w-5 h-5 text-zinc-400"/>
        </button>

        <div className="p-6 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-1">
            {paymentStep === 'form' && 'Konfirmasi Pembayaran'}
            {paymentStep === 'waiting' && 'Menunggu Pembayaran'}
            {paymentStep === 'success' && 'Pembayaran Berhasil!'}
          </h2>
          <p className="text-sm text-zinc-400">
            {paymentStep === 'form' && 'Lengkapi data pembayaran Anda'}
            {paymentStep === 'waiting' && 'Silakan transfer dan konfirmasi'}
            {paymentStep === 'success' && 'Akun Anda telah diupgrade'}
          </p>
        </div>

        <div className="p-6">
          {paymentStep === 'form' && (
            <form onSubmit={handleConfirmPayment} className="space-y-6">
              <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl">
                <h3 className="font-semibold text-white mb-3">Detail Pesanan</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Invoice Number</span>
                    <span className="font-mono text-white">{paymentData.invoice_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Queue Number</span>
                    <span className="font-mono text-cyan-400">{paymentData.queue_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Reference</span>
                    <span className="font-mono text-purple-400">{paymentData.reference}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-zinc-700">
                    <span className="text-zinc-400">Plan</span>
                    <span className="font-semibold text-white capitalize">{paymentData.plan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Amount</span>
                    <span className="font-bold text-green-400">
                      Rp {paymentData.amount.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-purple-400"/>
                  Informasi Pembayaran
                </h3>
                <div className="space-y-3">
                  <div className="bg-zinc-950/50 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-zinc-500 mb-1">OVO Number</p>
                      <p className="text-lg font-mono font-bold text-white">0822-5766-0240</p>
                      <p className="text-xs text-zinc-400">a.n. Rizelwinhaner</p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText('082257660240');
                        toast.success('Nomor OVO disalin!');
                      }}
                      className="border-zinc-700"
                    >
                      <Copy className="w-3 h-3 mr-1"/>
                      Copy
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="sender_name">Nama Pengirim *</Label>
                  <Input
                    id="sender_name"
                    name="sender_name"
                    required
                    placeholder="Nama lengkap Anda"
                    className="bg-zinc-950/50 border-zinc-800"
                  />
                </div>
                
                <div>
                  <Label htmlFor="sender_phone">Nomor WhatsApp *</Label>
                  <Input
                    id="sender_phone"
                    name="sender_phone"
                    type="tel"
                    required
                    placeholder="08xx-xxxx-xxxx"
                    className="bg-zinc-950/50 border-zinc-800"
                  />
                </div>

                <div>
                  <Label htmlFor="payment_method">Metode Pembayaran *</Label>
                  <select
                    id="payment_method"
                    name="payment_method"
                    required
                    className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-white"
                  >
                    <option value="OVO">OVO</option>
                    <option value="Transfer Bank">Transfer Bank</option>
                    <option value="E-Wallet Lain">E-Wallet Lain</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes">Catatan (Opsional)</Label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    placeholder="Informasi tambahan..."
                    className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-white resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <h4 className="font-semibold text-blue-300 mb-2 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4"/>
                  Langkah Pembayaran:
                </h4>
                <ol className="space-y-1.5 text-xs text-zinc-300">
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">1.</span>
                    <span>Transfer sesuai nominal ke nomor OVO di atas</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">2.</span>
                    <span>Klik tombol "Saya Sudah Bayar" di bawah</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">3.</span>
                    <span>Tunggu verifikasi otomatis (max 15 menit)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">4.</span>
                    <span>Akun akan otomatis aktif setelah diverifikasi</span>
                  </li>
                </ol>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 border-zinc-700"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin"/>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2"/>
                      Saya Sudah Bayar
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {paymentStep === 'waiting' && (
            <div className="text-center space-y-6">
              <div className="p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-500/20 mb-4">
                  <Clock className="w-8 h-8 text-yellow-400 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Menunggu Verifikasi</h3>
                <p className="text-sm text-zinc-400 mb-4">
                  Pembayaran Anda sedang diproses. Harap tunggu...
                </p>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950/50 rounded-lg">
                  <span className="text-xs text-zinc-500">Queue Number:</span>
                  <span className="font-mono font-bold text-yellow-400">
                    {paymentData.queue_number}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-zinc-800/50 rounded-xl">
                <p className="text-xs text-zinc-500 mb-1">Reference Number</p>
                <p className="font-mono text-lg text-purple-400 font-bold">
                  {paymentData.reference}
                </p>
              </div>

              <Button
                variant="outline"
                onClick={handleDownloadInvoice}
                className="w-full border-zinc-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Invoice
              </Button>

              <div className="p-4 bg-zinc-800/30 rounded-xl">
                <p className="text-sm text-zinc-400 mb-3">Butuh bantuan?</p>
                <a
                  href={`https://wa.me/6282257660240?text=Halo,%20saya%20mau%20konfirmasi%20pembayaran%0A%0AInvoice:%20${paymentData.invoice_number}%0AQueue:%20${paymentData.queue_number}%0ARef:%20${paymentData.reference}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm"
                >
                  <Smartphone className="w-4 h-4" />
                  Hubungi WhatsApp
                </a>
              </div>

              <p className="text-xs text-zinc-500">
                Sistem akan otomatis memeriksa setiap 5 detik. Maksimal 15 menit.
              </p>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="text-center space-y-6">
              <div className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-4">
                  <Check className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Pembayaran Berhasil!</h3>
                <p className="text-sm text-zinc-400 mb-4">
                  Akun Anda telah diupgrade ke <span className="text-cyan-400 font-semibold capitalize">{paymentData.plan}</span>
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg">
                  <span className="text-xs text-green-300">Invoice: {paymentData.invoice_number}</span>
                </div>
              </div>

              <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
                <p className="text-sm text-cyan-300 mb-2">🎉 Selamat! Anda mendapat:</p>
                <ul className="text-xs text-zinc-300 space-y-1 text-left">
                  <li>✨ Akses penuh tanpa iklan</li>
                  <li>🎁 Free trial 30 hari</li>
                  <li>🚀 Priority support 24/7</li>
                  <li>📊 Advanced analytics</li>
                </ul>
              </div>

              <Button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
              >
                <Check className="w-4 h-4 mr-2" />
                Tutup & Lihat Dashboard
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}