import { BillingHistory } from '@/components/billing/BillingHistory';
import { getUserPayments } from '@/lib/actions/payment';

export default async function InvoicesPage() {
  const payments = await getUserPayments();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Riwayat Pembayaran</h1>
          <p className="text-zinc-400">Lihat status pembayaran dan unggah bukti transfer Anda</p>
        </div>
        
        <BillingHistory payments={payments} />
      </div>
    </div>
  );
}