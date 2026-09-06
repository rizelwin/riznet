'use client';

import { CreditCard, Copy, Check, Upload, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { getActivePaymentMethods, createPayment, uploadPaymentProof, type PaymentMethod } from '@/lib/actions/payment';
import { toast } from 'sonner';

interface PaymentMethodComponentProps {
  planId?: string;
  amount?: number;
}

export function PaymentMethod({ planId, amount }: PaymentMethodComponentProps) {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [creatingPayment, setCreatingPayment] = useState(false);
  const [currentPaymentId, setCurrentPaymentId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  const loadPaymentMethods = async () => {
    try {
      const data = await getActivePaymentMethods();
      setMethods(data);
    } catch (error) {
      console.error('Failed to load payment methods:', error);
      toast.error('Gagal memuat metode pembayaran');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text.replace(/-/g, ''));
    setCopied(id);
    toast.success('Nomor rekening disalin!');
    setTimeout(() => setCopied(null), 2000);
  };

  const handleCreatePayment = async () => {
    if (!selectedMethod) {
      toast.error('Pilih metode pembayaran terlebih dahulu');
      return;
    }

    if (!planId || !amount) {
      toast.error('Plan dan amount harus ditentukan');
      return;
    }

    setCreatingPayment(true);
    try {
      const result = await createPayment(planId, amount, selectedMethod);
      
      if (result.success && result.paymentId) {
        setCurrentPaymentId(result.paymentId);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Gagal membuat pembayaran');
    } finally {
      setCreatingPayment(false);
    }
  };

  const handleUploadProof = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!currentPaymentId) {
      toast.error('Tidak ada pembayaran aktif');
      return;
    }

    setUploading(true);
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${currentPaymentId}-${Date.now()}.${fileExt}`;
      const filePath = `payment-proofs/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('payments')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('payments')
        .getPublicUrl(filePath);

      const result = await uploadPaymentProof(currentPaymentId, publicUrl);
      
      if (result.success) {
        toast.success(result.message);
        setCurrentPaymentId(null);
        setSelectedMethod(null);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Gagal mengupload bukti pembayaran');
    } finally {
      setUploading(false);
    }
  };

  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'bank_transfer': return '🏦';
      case 'ewallet': return '📱';
      case 'qris': return '📷';
      default: return '💳';
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      paid: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      verified: 'bg-green-500/10 text-green-400 border-green-500/20',
      rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
      expired: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  if (loading) {
    return (
      <Card variant="glass">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-zinc-800 rounded w-1/3"></div>
            <div className="h-20 bg-zinc-800 rounded"></div>
            <div className="h-20 bg-zinc-800 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#00d4aa]" />
          Metode Pembayaran
        </CardTitle>
        <CardDescription>Pilih metode pembayaran yang tersedia</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {methods.map((method) => (
            <div
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`bg-zinc-950/50 rounded-lg p-4 flex items-center justify-between border cursor-pointer transition-all ${
                selectedMethod === method.id
                  ? 'border-[#00d4aa] bg-[#00d4aa]/5'
                  : 'border-zinc-800/60 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">{getMethodIcon(method.type)}</div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">{method.name}</p>
                  <p className="text-lg font-mono font-bold text-white">{method.account_number}</p>
                  <p className="text-xs text-zinc-400">a.n. {method.account_holder}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(method.account_number, method.id);
                }}
              >
                {copied === method.id ? (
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
          ))}
        </div>

        {planId && amount && (
          <div className="pt-4 border-t border-zinc-800">
            <div className="bg-zinc-900/50 rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-zinc-400">Total Pembayaran:</span>
                <span className="text-2xl font-bold text-[#00d4aa]">
                  Rp {amount.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-[#00d4aa] to-blue-600 hover:from-[#00b894] hover:to-blue-700"
              onClick={handleCreatePayment}
              disabled={!selectedMethod || creatingPayment}
            >
              {creatingPayment ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Memproses...
                </>
              ) : (
                'Buat Pembayaran'
              )}
            </Button>
          </div>
        )}

        {currentPaymentId && (
          <div className="pt-4 border-t border-zinc-800">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-400 mb-1">Upload Bukti Pembayaran</p>
                  <p className="text-xs text-zinc-400">
                    Silakan transfer sesuai nominal, lalu upload bukti transfer Anda di sini.
                  </p>
                </div>
              </div>
            </div>

            <label className="block">
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleUploadProof}
                disabled={uploading}
                className="hidden"
              />
              <div className={`w-full py-3 rounded-lg border-2 border-dashed transition-all cursor-pointer ${
                uploading 
                  ? 'border-zinc-700 bg-zinc-900/50' 
                  : 'border-zinc-700 hover:border-[#00d4aa] bg-zinc-900/30 hover:bg-zinc-900/50'
              }`}>
                <div className="flex items-center justify-center gap-2 text-zinc-400">
                  {uploading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-zinc-600 border-t-[#00d4aa] rounded-full animate-spin" />
                      <span className="text-sm">Mengupload...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span className="text-sm">Klik untuk upload bukti transfer</span>
                    </>
                  )}
                </div>
              </div>
            </label>
          </div>
        )}

        <div className="pt-4 border-t border-zinc-800">
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>Pending</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-green-400" />
              <span>Verified</span>
            </div>
            <div className="flex items-center gap-1">
              <XCircle className="w-3 h-3 text-red-400" />
              <span>Rejected</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}