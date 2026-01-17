// app/faq/page.tsx
import { AdSlot } from "@/components/ad-slot";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznet-official.vercel.app";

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
    canonical: `${BASE_URL}/faq`,
  },
  openGraph: {
    title: "FAQ • Riz.Net Official",
    description: "Answers to common repair, warranty, and service questions. Trusted technician in Jakarta.",
    url: `${BASE_URL}/faq`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og/ft1.webp`,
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
    description: "Quick answers to repair, warranty & payment questions. 24/7 WhatsApp support.",
    images: [`${BASE_URL}/og/ft1.webp`],
  },
};

export default function FAQPage() {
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
          q: "Why isn’t my comment visible?",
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
          q: "What’s covered under warranty?",
          a: "Genuine parts and labor. If the same issue recurs within the warranty period, we’ll re-repair it at no cost (provided it’s not due to user error).",
        },
      ],
    },
    {
      category: "Payment & Pricing",
      items: [
        {
          q: "How can I pay?",
          a: "Cash, bank transfer (BCA, Mandiri), or QRIS. Payment is due **only after you’ve verified the repair is complete**.",
        },
        {
          q: "Are there hidden fees?",
          a: "**No.** The quoted price is final. If additional work is needed, we’ll ask your approval first — and you can cancel without charge.",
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
          q: "My phone keeps restarting — what’s wrong?",
          a: "Common causes: swollen battery (78%), faulty power IC (12%), overheating (7%), or software corruption (3%). We offer free diagnostics.",
        },
        {
          q: "My laptop is overheating and slow — what should I do?",
          a: "Replace thermal paste + clean heatsink: IDR 150,000. If it’s still hot, we’ll inspect the fan and heatpipe. 30-day cooling warranty included.",
        },
        {
          q: "Can you recover data from a completely dead phone?",
          a: "Yes, if the flash memory IC isn’t permanently damaged. Success rate: 87%. Starting at IDR 125,000 (free if unsuccessful).",
        },
      ],
    },
  ];

  return (
    <>
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-4">
          <AdSlot adSlot="1234567890" format="horizontal"/>
        </div>

        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 text-center">
            Frequently Asked Questions (FAQ)
          </h1>
          <p className="text-center text-muted-foreground mb-12">
            Find quick answers. Still unsure?{" "}
            <a
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20have%20a%20question%20about%20your%20service."
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              Chat us on WhatsApp
            </a>
            .
          </p>

          <div className="space-y-12">
            {faqs.map((category, idx) => (
              <section key={idx}>
                <h2 className="text-2xl font-bold mb-6 text-accent">
                  {category.category}
                </h2>
                <div className="space-y-6">
                  {category.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="border border-border rounded-lg p-6 bg-card"
                    >
                      <h3 className="font-semibold text-lg mb-3 flex items-start gap-3">
                        <span className="text-accent">Q:</span>
                        <span>{item.q}</span>
                      </h3>
                      <div className="pl-8">
                        <p className="text-muted-foreground leading-relaxed">
                          <span className="font-semibold text-foreground">A:</span>{" "}
                          {item.a}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-16 p-8 bg-accent/5 border border-accent/20 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our certified technician is ready to help 24/7 via WhatsApp.  
              <strong>Average response time: under 5 minutes.</strong>
            </p>
            <a
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-block bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              Chat on WhatsApp Now
            </a>
          </div>
        </div>

        <div className="container mx-auto px-4 mb-16">
          <AdSlot adSlot="0987654321" format="responsive"/>
        </div>
      </main>
    </>
  );
}