import { Metadata } from 'next';
import { OrdersClient } from './OrdersClient';

export const metadata: Metadata = {
  title: 'My Orders | Riz.Net',
  description: 'View your order history and track payments',
  robots: 'noindex, nofollow',
};

export default function OrdersPage() {
  return <OrdersClient />;
}
