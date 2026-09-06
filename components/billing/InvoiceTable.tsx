'use client';

import { useState } from 'react';
import { 
  CheckCircle2, Clock, XCircle, AlertCircle, Upload, FileText, ExternalLink 
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { uploadPaymentProof, type Payment } from '@/lib/actions/payment';
import { toast } from 'sonner';

interface InvoiceTableProps {
  payments: Payment[];
}

export function InvoiceTable({ payments }: InvoiceTableProps) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const handleUploadProof = async (e: React.ChangeEvent<HTMLInputElement>, paymentId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(paymentId);
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${paymentId}-${Date.now()}.${fileExt}`;
      const filePath = `payment-proofs/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('payments')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('payments')
        .getPublicUrl(filePath);

      const result = await uploadPaymentProof(paymentId, publicUrl);
      
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Gagal mengupload bukti pembayaran');
    } finally {
      setUploadingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      paid: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      verified: 'bg-green-500/10 text-green-400 border-green-500/20',
      rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
      expired: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
    };
    
    const labels: Record<string, string> = {
      pending: 'Menunggu Bukti',
      paid: 'Bukti Terkirim',
      verified: 'Terverifikasi',
      rejected: 'Ditolak',
      expired: 'Kadaluarsa',
    };

    const icons: Record<string, React.ReactNode> = {
      pending: <Clock className="w-3 h-3 mr-1" />,
      paid: <CheckCircle2 className="w-3 h-3 mr-1" />,
      verified: <CheckCircle2 className="w-3 h-3 mr-1" />,
      rejected: <XCircle className="w-3 h-3 mr-1" />,
      expired: <AlertCircle className="w-3 h-3 mr-1" />,
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles.pending}`}>
        {icons[status] || icons.pending}
        {labels[status] || 'Unknown'}
      </span>
    );
  };

  if (payments.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
        <p className="text-zinc-400">Belum ada riwayat pembayaran.</p>
        <p className="text-sm text-zinc-500 mt-1">Silakan lakukan upgrade plan terlebih dahulu.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-900/50 text-zinc-400 border-b border-zinc-800/60">
          <tr>
            <th className="px-6 py-4 font-medium">ID Transaksi</th>
            <th className="px-6 py-4 font-medium">Plan</th>
            <th className="px-6 py-4 font-medium">Jumlah</th>
            <th className="px-6 py-4 font-medium">Tanggal</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/60">
          {payments.map((payment) => (
            <tr key={payment.id} className="hover:bg-zinc-900/30 transition-colors">
              <td className="px-6 py-4 font-mono text-zinc-300">
                #{payment.id.slice(0, 8).toUpperCase()}
              </td>
              <td className="px-6 py-4 text-zinc-200 capitalize">
                {payment.plan_id.replace(/-/g, ' ')}
              </td>
              <td className="px-6 py-4 font-medium text-zinc-100">
                Rp {payment.amount.toLocaleString('id-ID')}
              </td>
              <td className="px-6 py-4 text-zinc-400">
                {new Date(payment.created_at).toLocaleDateString('id-ID', {
                  day: 'numeric', month: 'short', year: 'numeric',
                })}
              </td>
              <td className="px-6 py-4">
                {getStatusBadge(payment.status)}
              </td>
              <td className="px-6 py-4 text-right">
                {payment.status === 'pending' && (
                  <div className="flex items-center justify-end gap-2">
                    {payment.proof_url ? (
                      <a href={payment.proof_url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors">
                        <ExternalLink className="w-3 h-3 mr-1" /> Lihat Bukti
                      </a>
                    ) : (
                      <label className="cursor-pointer inline-flex items-center px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800 hover:bg-zinc-700 rounded-md transition-colors border border-zinc-700">
                        {uploadingId === payment.id ? (
                          <>
                            <div className="w-3 h-3 border-2 border-zinc-500 border-t-zinc-200 rounded-full animate-spin mr-1.5" />
                            Upload...
                          </>
                        ) : (
                          <>
                            <Upload className="w-3 h-3 mr-1.5" /> Upload Bukti
                          </>
                        )}
                        <input type="file" accept="image/*,.pdf" className="hidden"
                          onChange={(e) => handleUploadProof(e, payment.id)}
                          disabled={uploadingId === payment.id} />
                      </label>
                    )}
                  </div>
                )}
                
                {payment.status === 'verified' && payment.proof_url && (
                  <a href={payment.proof_url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-400 hover:text-green-300 transition-colors">
                    <ExternalLink className="w-3 h-3 mr-1" /> Lihat Bukti
                  </a>
                )}

                {payment.status === 'rejected' && (
                  <span className="text-xs text-red-400">
                    {payment.admin_notes || 'Silakan hubungi admin'}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}