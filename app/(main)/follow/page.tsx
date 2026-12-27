import { AdSlot } from "@/components/ad-slot";
import FollowContent from "./FollowContent";
import BusinessSchema from "@/components/schema/BusinessSchema";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznetofficial.com/";

export const metadata = {
  title: "Follow Me for More — Tech Insights & Development Tips | Riz.Net Official",
  description:
    "Follow Rizelwinhaner for daily tech insights, web development tips, cybersecurity best practices, and behind-the-scenes of building enterprise-grade applications. Join 5,000+ developers worldwide.",
  keywords: [
    "follow web developer",
    "tech insights Indonesia",
    "Next.js tutorials",
    "cybersecurity tips",
    "full-stack development content",
    "Rizelwinhaner social media",
  ],
  alternates: {
    canonical: `${BASE_URL}follow`,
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
    title: "Follow Me for More • Riz.Net Official",
    description:
      "Daily tech insights, development tips, and cybersecurity best practices from a professional full-stack developer. Join 5,000+ followers worldwide.",
    url: `${BASE_URL}follow`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}og/foto-teknisi.webp`,
        width: 1200,
        height: 630,
        alt: "Rizelwinhaner — Professional Web Developer & Tech Content Creator",
      },
    ],
    siteName: "Riz.Net Official",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Follow Me for More • Riz.Net",
    description:
      "Tech insights, dev tips & cybersecurity content. Join 5,000+ followers.",
    images: [`${BASE_URL}og/foto-teknisi.webp`],
  },
};

export default function FollowPage() {
  return (
    <>
      <BusinessSchema/>
      
      <main className="min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background"/>
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(131,58,180,0.05),transparent_50%)]"/>
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_bottom_left,rgba(29,78,216,0.05),transparent_50%)]"/>

        <div className="container mx-auto px-4 py-4 relative z-10">
          <AdSlot adSlot="1234567890" format="horizontal"/>
        </div>

        <div className="h-8 md:h-16" aria-hidden="true"/>

        <FollowContent/>

        <div className="h-8 md:h-16" aria-hidden="true"/>

        <div className="container mx-auto px-4 mb-16 relative z-10">
          <AdSlot adSlot="0987654321" format="responsive"/>
        </div>
      </main>
    </>
  );
}