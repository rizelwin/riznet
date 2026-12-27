// app/subscribe/page.tsx
import { AdSlot } from "@/components/ad-slot";
import SubscribeContent from "./SubscribeContent";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznetofficial.com/";

export const metadata = {
  title: "Subscribe to Our Newsletter — Weekly Tech Insights | Riz.Net Official",
  description:
    "Subscribe to Riz.Net Official newsletter for weekly tech insights, development tips, cybersecurity best practices, and exclusive content delivered to your inbox.",
  keywords: [
    "tech newsletter",
    "web development newsletter",
    "cybersecurity updates",
    "Next.js tips",
    "developer newsletter",
    "subscribe Riz.Net",
  ],
  alternates: {
    canonical: `${BASE_URL}subscribe`,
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
    title: "Subscribe to Newsletter • Riz.Net Official",
    description:
      "Weekly tech insights, development tips, and cybersecurity best practices.",
    url: `${BASE_URL}subscribe`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}og/foto-teknisi.webp`,
        width: 1200,
        height: 630,
        alt: "Riz.Net Official Newsletter — Weekly Tech Insights",
      },
    ],
    siteName: "Riz.Net Official",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subscribe to Newsletter • Riz.Net",
    description:
      "Weekly tech insights & dev tips.",
    images: [`${BASE_URL}og/foto-teknisi.webp`],
  },
};

export default function SubscribePage() {
  return (
    <>
      <main className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background"/>
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(131,58,180,0.05),transparent_50%)]" />
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_bottom_left,rgba(29,78,216,0.05),transparent_50%)]" />

        <div className="container mx-auto px-4 py-4 relative z-10">
          <AdSlot adSlot="1234567890" format="horizontal"/>
        </div>

        <div className="h-8 md:h-16" aria-hidden="true"/>

        <SubscribeContent/>

        <div className="h-8 md:h-16" aria-hidden="true"/>

        <div className="container mx-auto px-4 mb-16 relative z-10">
          <AdSlot adSlot="0987654321" format="responsive"/>
        </div>
      </main>
    </>
  );
}