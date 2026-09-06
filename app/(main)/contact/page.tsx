import { AdSlot } from '@/components/ad-slot';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  RefreshCw,
  CheckCircle2,
  ExternalLink,
  Shield,
  Zap,
  Award,
  Users,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';
const ADSTERRA_LINK = 'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

const getAdsterraLink = (url: string) => `${ADSTERRA_LINK}&redirect=${encodeURIComponent(url)}`;

const WhatsAppIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const GmailIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73l-5.85 4.548a.825.825 0 01-1.388 0L5.45 11.73v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.45 4.646l1.949 1.518 3.91 3.046a.824.824 0 001.382 0l3.91-3.046 1.949-1.518 1.523-1.153C21.691 2.279 24 3.434 24 5.457z"/>
  </svg>
);

export const metadata: Metadata = {
  title: 'Contact Us — 24/7 Phone & Laptop Repair in Jakarta | Riz.Net Official',
  description:
    'Contact Riz.Net via WhatsApp or Email for 24/7 phone, laptop, and PC repair services in Jakarta. On-site technician, free diagnostics, secure data backup.',
  keywords: 'riz.net contact, phone repair jakarta, laptop repair 24/7, teknisi jakarta, servis hp laptop',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Riz.Net Official',
    title: 'Contact Riz.Net — Professional Electronics Repair in Jakarta',
    description:
      'Fast, reliable 24/7 repair service for phones, laptops, and PCs in Jakarta. Free consultation, OEM parts, 2-month warranty.',
    images: [
      {
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Contact',
      },
    ],
    url: `${BASE_URL}/contact`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Contact Riz.Net — 24/7 Repair Service',
    description: 'Get instant help via WhatsApp or Email. Free diagnostics & data backup.',
    images: [`${BASE_URL}/og.webp`],
  },
  alternates: {
    canonical: `${BASE_URL}/contact`,
    languages: {
      'en-US': `${BASE_URL}/contact`,
      'x-default': `${BASE_URL}/contact`,
    },
  },
};

interface Review {
  id: string;
  rating: number;
  comment: string;
  user_name?: string;
  created_at: string;
  is_verified: boolean;
}

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
  handle: string;
  color: string;
  followers?: string;
}

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.283794027252!2d106.82518417522202!3d-6.17511629404108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3bc5a61d2c5%3A0x6c5d2b95b641b2d2!2sJl.%20Melati%20No.10%2C%20Petojo%20Utara%2C%20Kec.%20Gambir%2C%20Kota%20Jakarta%20Pusat!5e0!3m2!1sen!2sus!4v1718912000000!5m2!1sen!2sus';

const stats = [
  { icon: Users, label: 'Happy Customers', value: '1,200+' },
  { icon: Award, label: 'Years Experience', value: '5+' },
  { icon: Zap, label: 'Avg. Response', value: '8 min' },
  { icon: Shield, label: 'Warranty', value: '60 Days' },
];

const contactCards = [
  {
    icon: Phone,
    title: 'WhatsApp',
    subtitle: 'Recommended',
    content: '+62 822-5766-0240',
    description: 'Send photos/videos of the issue for faster and more accurate diagnosis.',
    color: '#25D366',
    href: getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair.'),
    customIcon: <WhatsAppIcon className="w-8 h-8" />,
  },
  {
    icon: Mail,
    title: 'Email',
    subtitle: 'Business Inquiries',
    content: 'rizelwinhaner@gmail.com',
    description: 'For detailed inquiries, business proposals, or partnership opportunities.',
    color: '#EA4335',
    href: getAdsterraLink('mailto:rizelwinhaner@gmail.com'),
    customIcon: <GmailIcon className="w-8 h-8" />,
  },
  {
    icon: MapPin,
    title: 'Workshop Address',
    subtitle: 'Visit Us',
    content: 'Jl. Melati No.10, Petojo Utara',
    description: 'Kec. Gambir, Jakarta Pusat. On-site service available (≤15 km radius).',
    color: '#6366F1',
    href: getAdsterraLink(mapEmbedUrl),
    customIcon: null,
  },
  {
    icon: Clock,
    title: 'Operating Hours',
    subtitle: 'Always Available',
    content: '24 Hours / 7 Days a Week',
    description: 'Always available, including weekends and national holidays.',
    color: '#F59E0B',
    href: null,
    customIcon: null,
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        <div className="mb-12 flex justify-center">
          <AdSlot adSlot="1234567890" format="horizontal" />
        </div>

        <section className="text-center mb-24 relative">            
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Get in <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Touch With Us
            </span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Professional repair service with guaranteed response within 8 minutes. We're here to help 24/7 with expert technical support.
          </p>
        </section>

        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-blue-500/10 blur-2xl" />
                  <div className="relative z-10">
                    <Icon className="w-8 h-8 mb-4 text-blue-400" />
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-24 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20 animate-pulse" />
          <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl text-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
            
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 border border-white/10 flex items-center justify-center shadow-2xl">
                <MessageSquare className="w-10 h-10 text-blue-400" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                AI-Powered Instant Support
              </h2>
              <p className="text-gray-400 mb-8 text-lg max-w-2xl mx-auto">
                Get diagnostic suggestions in seconds with our intelligent AI assistant before contacting human support.
              </p>
              
              <Link
                href="/help"
                className="inline-flex items-center gap-3 bg-white text-black font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                <MessageSquare className="w-5 h-5" />
                Chat with AI Support
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-6">
            {contactCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} style={{ background: `linear-gradient(135deg, ${item.color}10, transparent)` }} />
                  
                  <div className="relative z-10">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      {item.customIcon ? (
                        item.customIcon
                      ) : (
                        <Icon className="w-8 h-8" style={{ color: item.color }} />
                      )}
                    </div>
                    
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-bold text-2xl text-white">{item.title}</h3>
                      {item.subtitle && (
                        <span 
                          className="px-3 py-1 text-xs font-bold rounded-full"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          {item.subtitle}
                        </span>
                      )}
                    </div>
                    
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer nofollow"
                        className="text-2xl font-bold block mb-4 transition-colors hover:opacity-80"
                        style={{ color: item.color }}
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-2xl font-bold mb-4" style={{ color: item.color }}>
                        {item.content}
                      </p>
                    )}
                    
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-24">
          <div className="relative rounded-3xl bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -mr-20 -mt-20" />
            
            <div className="relative z-10 flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-2xl text-white mb-4">Data Security Guarantee</h3>
                <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                  We never access or delete your data without explicit permission. All repairs are performed with strict confidentiality protocols.
                </p>
                <div className="flex flex-wrap gap-4">
                  {['Free Backup', 'Privacy Protected', 'Warranty Included'].map((badge, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-bold border border-emerald-500/20"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-3">Find Our Workshop</h2>
            <p className="text-lg text-gray-400">Visit us or request on-site service</p>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-10 pointer-events-none" />
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="450"
              frameBorder="0"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Riz.Net Location in Central Jakarta"
              className="w-full grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </section>

        <div className="mb-12 flex justify-center">
          <AdSlot adSlot="0987654321" format="responsive" />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Riz.Net Official',
              image: `${BASE_URL}/logo.webp`,
              url: `${BASE_URL}/contact`,
              telephone: '+6282257660240',
              email: 'rizelwinhaner@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. Melati No.10',
                addressLocality: 'Central Jakarta',
                addressRegion: 'DKI Jakarta',
                postalCode: '10110',
                addressCountry: 'ID',
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '00:00',
                closes: '23:59',
              },
              priceRange: '$$',
            }),
          }}
        />
      </main>
    </div>
  );
}