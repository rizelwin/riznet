import { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Repair Services Overview | Riz.Net Documentation",
  description: "Explore our comprehensive range of professional repair services for smartphones, laptops, PCs, and data recovery. 60-day warranty and free consultation included.",
  openGraph: {
    title: "Repair Services Overview | Riz.Net",
    description: "Professional electronics repair services with enterprise-grade security and 24/7 support.",
    images: ["/og.webp"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}