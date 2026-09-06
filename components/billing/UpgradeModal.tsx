'use client';

import { useState } from 'react';
import { Check, Loader2, AlertCircle, X } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { formatPrice, pricingPlans } from '@/data/pricing-plans';
import { upgradeSubscription } from '@/lib/actions/upgrade-subscription';
import { toast } from 'sonner';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  planId: string;
  onSuccess: () => void;
}

export function UpgradeModal({ isOpen, onClose, planId, onSuccess }: UpgradeModalProps) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'confirm' | 'processing' | 'success' | 'error'>('confirm');
  const [errorMessage, setErrorMessage] = useState('');
  
  const plan = pricingPlans.find((p) => p.id === planId);
  if (!plan) return null;

  const handleUpgrade = async () => {
    setLoading(true);
    setStep('processing');
    setErrorMessage('');
    
    try {
      const result = await upgradeSubscription(planId);

      if (!result.success) {
        setStep('error');
        setErrorMessage(result.message);
        toast.error(result.message);
      } else {
        setStep('success');
        toast.success(result.message);
        
        setTimeout(() => {
          onSuccess();
          onClose();
          setStep('confirm');
        }, 2000);
      }
    } catch (error: any) {
      setStep('error');
      setErrorMessage(error.message || 'Terjadi kesalahan tak terduga.');
      toast.error('Gagal memproses upgrade');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    setStep('confirm');
    setErrorMessage('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upgrade Plan" size="md">
      {step === 'confirm' && (
        <div className="space-y-6">
          <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl">
            <p className="text-sm text-zinc-400 mb-1">Upgrade ke</p>
            <p className="text-2xl font-bold text-white capitalize">{plan.name}</p>
            <p className="text-lg font-semibold text-[#00d4aa] mt-2">
              {formatPrice(plan.monthlyPrice)}/bulan
            </p>
          </div>
          
          <div>
            <p className="text-sm text-zinc-400 mb-3 font-medium">Fitur yang akan Anda dapatkan:</p>
            <ul className="space-y-2">
              {plan.features.slice(0, 5).map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-xs text-yellow-200/80">
               Pembayaran akan diproses melalui sistem billing kami. Anda bisa membatalkan kapan saja.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={handleClose}>
              Batal
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700" 
              onClick={handleUpgrade}
            >
              Konfirmasi Upgrade
            </Button>
          </div>
        </div>
      )}

      {step === 'processing' && (
        <div className="text-center py-8">
          <Loader2 className="w-12 h-12 animate-spin text-[#00d4aa] mx-auto mb-4" />
          <p className="text-zinc-300 font-medium">Memproses upgrade...</p>
          <p className="text-sm text-zinc-500 mt-2">Mohon tunggu sebentar</p>
        </div>
      )}

      {step === 'success' && (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
            <Check className="w-8 h-8 text-green-400" />
          </div>
          <p className="text-xl font-bold text-white mb-2">Upgrade Berhasil!</p>
          <p className="text-sm text-zinc-400">Akun Anda telah diupgrade ke <span className="text-[#00d4aa] font-semibold">{plan.name}</span></p>
        </div>
      )}

      {step === 'error' && (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-4">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-xl font-bold text-white mb-2">Upgrade Gagal</p>
          <p className="text-sm text-zinc-400 mb-4">{errorMessage}</p>
          <Button 
            variant="outline" 
            onClick={() => setStep('confirm')}
            className="min-w-[120px]"
          >
            Coba Lagi
          </Button>
        </div>
      )}
    </Modal>
  );
}