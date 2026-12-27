import { Metadata } from 'next';
import { ServicesClient } from './ServicesClient';

export const metadata: Metadata = {
  title: 'Service Management | Admin Dashboard',
  description: 'Manage all service requests, assign technicians, and track progress',
  robots: 'noindex, nofollow',
};

export default function ServicesPage() {
  return <ServicesClient />;
}
