import type { Metadata } from 'next';
import LegalContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Legal Department | Riz.Net Official',
  description:
    'Reach out to Riz.Net Legal, Admin, and Support teams via Email or WhatsApp. 24/7 response for legal inquiries, partnership requests, and technical support.',
  keywords: [
    'riznet contact',
    'legal contact',
    'support email',
    'whatsapp support',
    'riznet official',
  ],
  openGraph: {
    title: 'Contact Legal Department | Riz.Net Official',
    description:
      'Reach out to Riz.Net Legal, Admin, and Support teams via Email or WhatsApp.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'Riz.Net Official',
  },
  alternates: {
    canonical: 'https://riznetofficial.com/legal/contact',
  },
};

export default function LegalContactPage() {
  return <LegalContactClient/>;
}