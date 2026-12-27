import { Metadata } from 'next';
import { LEGAL_CONFIG } from '@/lib/legal-config';
import { ArticlesList } from './content/articles';
import { TreatiesSection } from './content/treaties';
import { SignatureBlock } from './components/signature-block';
import dynamic from 'next/dynamic';

const AdSlot = dynamic(() => import('@/components/ad-slot').then(mod => ({ default: mod.AdSlot })), {
  loading: () => <div className="h-24 bg-slate-100 dark:bg-slate-800 animate-pulse rounded mb-10" />,
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Copyright Declaration — International Legal Framework | Riz.Net Official',
  description: 'Official Copyright Declaration of CV Rizelwinhaner Teknologi. Binding legal framework under Berne Convention, WIPO Treaty, TRIPS Agreement, and Indonesian Copyright Law No. 28/2014.',
  keywords: 'copyright declaration, riz.net copyright, berne convention, wipo treaty, dmca, hak cipta indonesia',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/copyright`,
    languages: {
      'en-US': `${BASE_URL}/legal/copyright`,
      'id-ID': `${BASE_URL}/legal/copyright`,
      'x-default': `${BASE_URL}/legal/copyright`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Copyright Declaration • Riz.Net Official',
    description: 'International copyright declaration under Berne Convention, WIPO, TRIPS, and UU No. 28/2014.',
    images: [
      {
        url: `${BASE_URL}/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Copyright Declaration',
      },
    ],
    url: `${BASE_URL}/legal/copyright`,
  },
};

export default function CopyrightPage() {
  const showAds = true;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: 'Copyright Declaration — Riz.Net Official',
    description: 'International copyright declaration under Berne Convention, WIPO Treaty, TRIPS Agreement, and Indonesian Law No. 28/2014',
    url: `${BASE_URL}/copyright`,
    copyrightHolder: {
      '@type': 'Organization',
      name: LEGAL_CONFIG.entity.name,
      url: BASE_URL,
    },
    copyrightYear: '2021-2026',
    datePublished: '2021-01-01',
    dateModified: '2026-06-11',
  };

  return (
    <div className="copyright-declaration">
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="legal-document-header">
        <div className="legal-seal-container">
          <div className="legal-seal">
            <div className="legal-seal-ring" />
            <div className="legal-seal-circle">
              <div className="legal-seal-symbol">©</div>
              <div className="legal-seal-text">
                Rizelwinhaner<br />Teknologi
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-sans tracking-[0.35em] text-gray-500 dark:text-gray-400 uppercase font-semibold mb-4">
            Official Legal Declaration
          </p>
          <h1 className="legal-document-title">
            COPYRIGHT DECLARATION
          </h1>
          <p className="legal-document-subtitle">
            Pernyataan Hak Cipta Resmi
          </p>
          
          <div className="legal-document-meta">
            <div className="legal-meta-item">
              <span className="legal-meta-label">Document No.</span>
              <span className="legal-meta-value">{LEGAL_CONFIG.documentNumber}</span>
            </div>
            <div className="legal-meta-item">
              <span className="legal-meta-label">Ratification Date</span>
              <span className="legal-meta-value">{LEGAL_CONFIG.ratificationDate}</span>
            </div>
            <div className="legal-meta-item">
              <span className="legal-meta-label">Legal Status</span>
              <span className="legal-status-badge">
                <span className="legal-status-dot" />
                In Force
              </span>
            </div>
          </div>
        </div>
      </header>

      {showAds && (
        <div className="flex justify-center mb-12 px-4">
          <AdSlot adSlot="5780382954" format="horizontal" />
        </div>
      )}

      <div className="legal-document-content">
        <ArticlesList />
        <TreatiesSection />
        <SignatureBlock />
      </div>

    </div>
  );
}