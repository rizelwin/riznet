import { Metadata } from 'next';
import { BillingClient } from './BillingClient';

export const metadata: Metadata = {
  title: 'Billing | Riz.Net',
  description: 'Manage your billing, invoices, and payment methods',
  robots: 'noindex, nofollow',
};

export default function BillingPage() {
  return <BillingClient />;
}
