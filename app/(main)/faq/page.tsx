import { AdSlot } from "@/components/ad-slot";
import { FAQClient } from "./FAQClient";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  FileText,
  Shield,
  Wrench,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://riznetofficial.com/";

export const metadata = {
  title: "FAQ — Common Questions & Comment Policy | Riz.Net Official",
  description:
    "Frequently asked questions about phone, laptop, and PC repair, warranty, payment, and comment guidelines. Get answers or consult us 24/7 via WhatsApp.",
  keywords: [
    "phone repair FAQ Jakarta",
    "laptop service warranty",
    "Riz.Net comment policy",
    "data recovery questions",
    "on-site technician Jakarta",
  ],
  alternates: {
    canonical: `${BASE_URL}faq`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "FAQ • Riz.Net Official",
    description:
      "Answers to common repair, warranty, and service questions. Trusted technician in Jakarta.",
    url: `${BASE_URL}faq`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}og/ft1.webp`,
        width: 1200,
        height: 630,
        alt: "Riz.Net Official — 24/7 Phone & Laptop Repair in Jakarta",
      },
    ],
    siteName: "Riz.Net Official",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ • Riz.Net",
    description:
      "Quick answers to repair, warranty & payment questions. 24/7 WhatsApp support.",
    images: [`${BASE_URL}og/ft1.webp`],
  },
};

const faqs = [
  {
    category: "Comment Policy (House Rules)",
    items: [
      {
        q: "Can I promote products or services in the comments?",
        a: "No. The comment section is for relevant discussion only. Spam or self-promotion will be removed without notice.",
      },
      {
        q: "Are comments monitored?",
        a: "Yes. Our team moderates comments regularly. Comments containing hate speech, discriminatory language, explicit content, or off-topic material will not be published.",
      },
      {
        q: "Why isn't my comment visible?",
        a: "It may be in the moderation queue or violate our guidelines. Contact us via WhatsApp for clarification.",
      },
    ],
  },
  {
    category: "Repair & Service",
    items: [
      {
        q: "How long does phone or laptop repair take?",
        a: "Common fixes (screen, battery, charging port): 1–2 hours. Complex issues (motherboard, power IC): 1–3 days. We provide real-time updates via WhatsApp.",
      },
      {
        q: "Is my data safe during repair?",
        a: "We never access or delete your data without permission. Free backup included for all customers. However, we recommend you back up critical data before sending your device.",
      },
      {
        q: "Do you offer on-site service?",
        a: "Yes, within Jakarta and nearby areas (≤15 km radius). Transport fee: IDR 50,000–100,000 based on distance.",
      },
    ],
  },
  {
    category: "Warranty",
    items: [
      {
        q: "How long is the repair warranty?",
        a: "**2 months** for the same issue. Exclusions: physical damage (drops, liquid), unauthorized firmware modifications, or user-caused errors.",
      },
      {
        q: "What's covered under warranty?",
        a: "Genuine parts and labor. If the same issue recurs within the warranty period, we'll re-repair it at no cost (provided it's not due to user error).",
      },
    ],
  },
  {
    category: "Payment & Pricing",
    items: [
      {
        q: "How can I pay?",
        a: "Cash, bank transfer (BCA, Mandiri), or QRIS. Payment is due **only after you've verified the repair is complete**.",
      },
      {
        q: "Are there hidden fees?",
        a: "**No.** The quoted price is final. If additional work is needed, we'll ask your approval first — and you can cancel without charge.",
      },
      {
        q: "Can I negotiate the price?",
        a: "Our prices are already competitive. We offer discounts for loyal customers, bundle services, or referrals.",
      },
    ],
  },
  {
    category: "Technical Issues",
    items: [
      {
        q: "My phone keeps restarting — what's wrong?",
        a: "Common causes: swollen battery (78%), faulty power IC (12%), overheating (7%), or software corruption (3%). We offer free diagnostics.",
      },
      {
        q: "My laptop is overheating and slow — what should I do?",
        a: "Replace thermal paste + clean heatsink: IDR 150,000. If it's still hot, we'll inspect the fan and heatpipe. 30-day cooling warranty included.",
      },
      {
        q: "Can you recover data from a completely dead phone?",
        a: "Yes, if the flash memory IC isn't permanently damaged. Success rate: 87%. Starting at IDR 125,000 (free if unsuccessful).",
      },
    ],
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a.replace(/\*\*/g, ""),
        },
      }))
    ),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${BASE_URL}#organization`,
    name: "Riz.Net Official",
    url: BASE_URL,
    logo: `${BASE_URL}assets/logo.webp`,
    image: `${BASE_URL}og/foto-teknisi.webp`,
    description:
      "Expert repair services for smartphones, laptops, and PCs in Jakarta and Greater Area.",
    telephone: "+6282257660240",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Melati No.10",
      addressLocality: "Jakarta",
      addressRegion: "DKI Jakarta",
      postalCode: "10000",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.2,
      longitude: 106.816666,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    priceRange: "IDR 50,000 - IDR 100,000,000",
    areaServed: {
      "@type": "City",
      name: "Jakarta",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.9,
      bestRating: 5,
      worstRating: 1,
      reviewCount: 87,
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "ID",
      returnPolicyCategory:
        "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 60,
      returnMethod: "https://schema.org/ReturnAtKiosk",
      returnFees: "https://schema.org/FreeReturn",
      returnPolicySeasonalOverride: [],
    },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "50000",
        currency: "IDR",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "ID",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 1,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 3,
          unitCode: "DAY",
        },
      },
    },
  };

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Frequently Asked Questions",
    description:
      "Frequently asked questions about phone, laptop, and PC repair, warranty, payment, and comment guidelines.",
    url: `${BASE_URL}faq`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: "Riz.Net Official",
      url: BASE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Phone and Laptop Repair Services",
    },
    dateModified: new Date().toISOString().split("T")[0],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />

      <main className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background" />
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(131,58,180,0.05),transparent_50%)]" />
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_bottom_left,rgba(29,78,216,0.05),transparent_50%)]" />

        <div className="container mx-auto px-4 py-4 relative z-10">
          <AdSlot adSlot="1234567890" format="horizontal" />
        </div>

        <div className="h-16 md:h-32" aria-hidden="true" />

        <div className="container mx-auto px-4 pb-12 max-w-4xl relative z-10">
          <header className="text-center mb-12 space-y-4">
            <Badge
              variant="outline"
              className="px-4 py-1.5 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm bg-primary/5 text-primary border-primary/20 shadow-sm"
            >
              Support Center
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-foreground/60">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about our repair services, warranty,
              and policies. Can&apos;t find the answer? Reach out to our support
              team.
            </p>
            <time
              dateTime={new Date().toISOString().split("T")[0]}
              className="block text-sm text-muted-foreground/70"
            >
              Last updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </header>

          <FAQClient faqs={faqs} />

          <div className="h-16 md:h-24" aria-hidden="true" />
          <section
            aria-label="Contact support"
            className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl p-8 md:p-12 text-center shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none transition-opacity group-hover:opacity-80" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Still have questions?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Our support team is available 24/7 to help you with any
                inquiries regarding your device repair or our services.
              </p>
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-3.5 font-semibold shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
                aria-label="Chat with Riz.Net support on WhatsApp"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                Chat with Support
              </a>
            </div>
          </section>

          <nav
            aria-label="Related pages"
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[
              {
                href: "/services",
                label: "Our Services",
                icon: Wrench,
                desc: "View all repair services",
              },
              {
                href: "/garansi",
                label: "Warranty Policy",
                icon: Shield,
                desc: "2-month hardware warranty",
              },
              {
                href: "/terms",
                label: "Terms of Service",
                icon: FileText,
                desc: "Read our terms & conditions",
              },
              {
                href: "/lprivacy",
                label: "Privacy Policy",
                icon: Shield,
                desc: "How we handle your data",
              },
              {
                href: "/contact",
                label: "Contact Us",
                icon: MessageSquare,
                desc: "Get in touch with our team",
              },
              {
                href: "/help",
                label: "Help Center",
                icon: HelpCircle,
                desc: "More guides & resources",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-xl border border-border/50 bg-white/40 dark:bg-white/5 backdrop-blur-sm p-4 hover:bg-primary/5 hover:border-primary/20 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                    <link.icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm truncate">
                      {link.label}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {link.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </nav>
        </div>

        <div className="container mx-auto px-4 mb-16 mt-8 relative z-10">
          <AdSlot adSlot="0987654321" format="responsive" />
        </div>
      </main>
    </>
  );
}