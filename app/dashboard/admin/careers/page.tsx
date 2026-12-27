import type { Metadata } from 'next';
import CareersAdminClient from './CareersAdminClient';

export const metadata: Metadata = {
  title: 'Manage Careers - Admin Dashboard',
  description: 'Manage job postings and applications',
};

export default function CareersAdminPage() {
  return <CareersAdminClient />;
}