import { Metadata } from 'next';
import RevenueClient from './RevenueClient';

export const metadata: Metadata = {
  title: 'Revenue & Financial - Admin Dashboard',
  description: 'Revenue reports and financial analytics',
};

export default function RevenuePage() {
  return <RevenueClient />;
}
