import { Metadata } from 'next';
import { TrackingClient } from './TrackingClient';

export const metadata: Metadata = {
  title: 'Lacak Servis | Riz.Net',
  description: 'Lacak status perbaikan perangkat Anda secara real-time',
  robots: 'noindex, nofollow',
};

export default function TrackingPage() {
  return <TrackingClient />;
}
