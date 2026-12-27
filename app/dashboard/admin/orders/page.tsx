import { Metadata } from 'next';
import OrdersClient from './OrdersClient';

export const metadata: Metadata = {
  title: 'Order Management - Admin Dashboard',
  description: 'Manage all orders',
};

export default function OrdersPage() {
  return <OrdersClient />;
}
