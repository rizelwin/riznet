import { Metadata } from "next";
import SupportClient from "./SupportClient";

export const metadata: Metadata = {
  title: "24/7 Support & Contact | Riz.Net Documentation",
  description: "Get instant help from Riz.Net support team. 24/7 WhatsApp consultation, email support, and walk-in service in Jakarta & Depok. Average response time: 8 minutes.",
  openGraph: {
    title: "24/7 Support & Contact | Riz.Net",
    description: "Professional support available around the clock. Contact us via WhatsApp, email, or visit our Jakarta workshop.",
    images: ["/og.webp"],
  },
};

export default function SupportPage() {
  return <SupportClient />;
}