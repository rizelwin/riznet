'use client';

import { useState } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';

interface CancelSubscriptionProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CancelSubscription({ isOpen, onClose, onSuccess }: CancelSubscriptionProps) {
  const [loading, setLoading] = useState(false);
  const [reason, setReason] = useState('');

  const handleCancel = async () => {
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      onSuccess();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cancel Subscription" size="md">
      <div className="space-y-6">
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3">
          <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
          <div>
            <p className="font-semibold text-red-300 mb-1">Peringatan</p>
            <p className="text-sm text-zinc-400">
              Jika Anda membatalkan langganan, Anda akan kehilangan akses ke fitur premium
              setelah periode billing saat ini berakhir.
            </p>
          </div>
        </div>
        <div>
          <label className="block text-sm text-zinc-300 mb-2">
            Alasan pembatalan (opsional)
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder="Ceritakan alasan Anda..."
            className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-white resize-none focus:outline-none focus:ring-2 focus:ring-red-500/50"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Tetap Langganan
          </Button>
          <Button variant="danger" className="flex-1" onClick={handleCancel} loading={loading}>
            Ya, Batalkan
          </Button>
        </div>
      </div>
    </Modal>
  );
}