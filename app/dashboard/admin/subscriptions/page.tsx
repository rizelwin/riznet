import { Metadata } from 'next';
import SubscriptionsClient from './SubscriptionsClient';

export const metadata: Metadata = {
  title: 'Subscription Management - Admin Dashboard',
  description: 'Manage all user subscriptions',
};

export default function SubscriptionsPage() {
  return <SubscriptionsClient />;
}
