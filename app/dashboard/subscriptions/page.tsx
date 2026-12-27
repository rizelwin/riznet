import { Metadata } from 'next';
import { SubscriptionsClient } from './SubscriptionsClient';

export const metadata: Metadata = {
  title: 'My Subscriptions | Riz.Net',
  description: 'Manage your active subscriptions and billing plans',
  robots: 'noindex, nofollow',
};

export default function SubscriptionsPage() {
  return <SubscriptionsClient />;
}
