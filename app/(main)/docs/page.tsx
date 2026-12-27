import { Metadata } from "next";
import DocClient from "./DocsClient";

export const metadata: Metadata = {
  title: "Documentation | Riz.Net Official",
  description: "Comprehensive documentation for Riz.Net services, API reference, and technical guides. Built by Rizelwinhaner, ATEI-Certified Electronics Technician.",
  openGraph: {
    title: "Documentation | Riz.Net Official",
    description: "Professional repair services, API docs, and technical guides. 24/7 Support in Jakarta & Depok.",
    images: ["/og.webp"],
  },
};

export default function DocPage() {
  return <DocClient />;
}