import { Metadata } from "next";
import ApiClient from "./ApiClient";

export const metadata: Metadata = {
  title: "API Overview & Compliance | Riz.Net Documentation",
  description: "Riz.Net API is fully compliant with GDPR, ISO 27001, SOC 2, and Indonesian UU PDP. Learn about our data protection standards and international certifications.",
  openGraph: {
    title: "API Overview & Compliance | Riz.Net",
    description: "Enterprise-grade API with full GDPR compliance, international certifications, and Indonesian legal protection.",
    images: ["/og.webp"],
  },
};

export default function ApiPage() {
  return <ApiClient />;
}