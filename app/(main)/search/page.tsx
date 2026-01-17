// app/search/page.tsx
import { Metadata } from 'next';
import { Search, Zap, MessageCircle, FileText, Wrench } from "lucide-react";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznet-official.vercel.app";

export const metadata: Metadata = {
  title: "Search Results | Riz.Net Official",
  description: "Find tech articles, phone/laptop repair guides, and technical solutions at Riz.Net — certified technician, 30-day warranty.",
  keywords: [
    "search phone repair guide",
    "overheating laptop fix",
    "data recovery Jakarta",
    "motherboard repair service",
    "24/7 tech support Jakarta",
    "Riz.Net search",
  ],
  authors: [{ name: "Rizel Winhaner", url: BASE_URL }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/search`,
    languages: { "en-US": `${BASE_URL}/search` },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Riz.Net Official",
    title: "Search — Riz.Net 24/7 Phone & Laptop Repair",
    description: "Find technical solutions: phone/laptop repair, data recovery, and tech education articles.",
    url: `${BASE_URL}/search`,
    images: [
      {
        url: `${BASE_URL}/og/homepage-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Riz.Net — 24/7 Phone & Laptop Repair in Jakarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "🔍 Search | Riz.Net",
    description: "Find repair guides & tech articles — fast, accurate, from certified technicians.",
    creator: "@rizelwinhaner",
    images: [`${BASE_URL}/og/homepage-og.jpg`],
  },
};

export default function SearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Search — Riz.Net Official",
            description: "Search page for Riz.Net technical services and articles",
            url: `${BASE_URL}/search`,
            publisher: {
              "@type": "ComputerService",
              name: "Riz.Net Official",
              url: BASE_URL,
              sameAs: [
                "https://wa.me/6282257660240",
                "https://www.instagram.com/rizelwinhaner",
                "https://www.tiktok.com/@rizelwinhaner",
                "https://www.youtube.com/@rizelwinhanerjr",
              ],
            },
            potentialAction: {
              "@type": "SearchAction",
              target: `${BASE_URL}/search?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
            dateModified: "2026-01-01",
          }),
        }}
      />

      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-10 sm:py-12 max-w-4xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 text-blue-500 mb-4">
              <Search className="w-8 h-8"/>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">Search Results</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Full search functionality is under development. In the meantime, here are the fastest ways to find a
              solution:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <Link
              href="/artikel"
              className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all bg-card hover:bg-accent/5"
            >
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                <FileText className="w-5 h-5"/>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Articles & Guides</h3>
                <p className="text-sm text-muted-foreground">
                  Self-help solutions: cracked screen, swollen battery, overheating, bootloop, and more.
                </p>
              </div>
            </Link>

            <Link
              href="/services"
              className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all bg-card hover:bg-accent/5"
            >
              <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                <Wrench className="w-5 h-5"/>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Repair Services</h3>
                <p className="text-sm text-muted-foreground">
                  Phone, laptop & PC repair — free diagnosis, 1–2 hours, 30-day warranty, genuine parts.
                </p>
              </div>
            </Link>

            <Link
              href="/faq"
              className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all bg-card hover:bg-accent/5"
            >
              <div className="p-2 bg-green-500/10 text-green-500 rounded-lg">
                <Zap className="w-5 h-5"/>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Popular FAQs</h3>
                <p className="text-sm text-muted-foreground">
                  Common questions: pricing, turnaround time, data backup, warranty terms, and more.
                </p>
              </div>
            </Link>

            <Link
              href="/contact"
              className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all bg-card hover:bg-accent/5"
            >
              <div className="p-2 bg-teal-500/10 text-teal-500 rounded-lg">
                <MessageCircle className="w-5 h-5"/>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Live Consultation</h3>
                <p className="text-sm text-muted-foreground">
                  Free 24/7 consultation via WhatsApp — our technician is ready to help.
                </p>
              </div>
            </Link>
          </div>

          <div className="text-center p-6 sm:p-8 bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-blue-200/30 dark:border-blue-800/30 rounded-xl">
            <h2 className="text-2xl font-bold mb-3">Need Immediate Help?</h2>
            <p className="text-muted-foreground mb-5">
              Message our technician directly — fast response, accurate diagnosis.
            </p>
            <a
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20need%20help."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium shadow transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.967-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp Now
            </a>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground mb-4">Or explore other pages:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/" className="text-sm text-primary hover:underline">Home</Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/artikel" className="text-sm text-primary hover:underline">Latest Articles</Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/testimoni" className="text-sm text-primary hover:underline">Testimonials</Link>
              <span className="text-muted-foreground">•</span>
              <Link href="/garansi" className="text-sm text-primary hover:underline">Warranty</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}