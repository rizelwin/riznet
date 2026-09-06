// app/orders/[id]/page.tsx
import { OrderDetailClient } from './order-detail-client';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { id: 'dummy-order-1' },
    { id: 'dummy-order-2' },
  ];
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  return <OrderDetailClient orderId={params.id} />;
}