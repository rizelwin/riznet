import type { Metadata } from "next";
import WhyChooseRizNetClient from "./WhyChooseRizNetClient";

export const metadata: Metadata = {
  title: "Why Choose Riz.Net | Premium Tech Repair in Jakarta",
  description:
    "Discover why thousands of customers trust Riz.Net for smartphone, laptop, and PC repairs. ATEI-certified technician, 2-month hardware warranty, free data backup, and 24/7 WhatsApp support.",
  alternates: {
    canonical: "https://riznetofficial.com/why-choose-riznet",
  },
  openGraph: {
    title: "Why Choose Riz.Net | Profesional Tech Repair in Jakarta",
    description:
      "Premium repair services with warranty, free data backup, and 24/7 consultation — built by an ATEI-certified electronics technician.",
    url: "https://riznetofficial.com/why-choose-riznet",
    siteName: "Riz.Net Official",
    images: [
      {
        url: "/og/default.webp",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Choose Riz.Net | Premium Tech Repair in Jakarta",
    description:
      "ATEI-certified technician • 60-day warranty • Free data backup • 24/7 WhatsApp support",
  },
};

export default function WhyChooseRizNetPage() {
  return <WhyChooseRizNetClient/>;
}