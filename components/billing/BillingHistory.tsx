import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';
import { InvoiceTable } from './InvoiceTable';
import { Payment } from '@/lib/actions/payment'; // Pastikan interface Payment diekspor dari lib/actions/payment.ts

interface BillingHistoryProps {
  payments: Payment[];
}

export function BillingHistory({ payments }: BillingHistoryProps) {
  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle>Riwayat Transaksi</CardTitle>
        <CardDescription>Kelola pembayaran dan lihat status verifikasi Anda</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <InvoiceTable payments={payments} />
      </CardContent>
    </Card>
  );
}