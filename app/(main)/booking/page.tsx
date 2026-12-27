import { Metadata } from 'next';
import BookingClient from './BookingClient';

export const metadata: Metadata = {
  title: 'Ambil Nomor Antrean & Booking Servis | Riz.Net',
  description:
    'Dapatkan nomor antrean dan tiket servis resmi dengan QR Code. Layanan perbaikan smartphone, laptop, PC, dan data recovery cepat dan transparan.',
  openGraph: {
    title: 'Booking Servis & Antrean Online | Riz.Net',
    description: 'Ambil antrean servis kilat dengan nomor tiket digital dan QR Code.',
  },
};

export default function BookingPage() {
  return <BookingClient />;
}
