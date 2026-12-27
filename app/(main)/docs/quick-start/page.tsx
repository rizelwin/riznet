import { Metadata } from "next";
import QuickStartClient from "./QuickStartClient";

export const metadata: Metadata = {
  title: "Quick Start Guide | Riz.Net Documentation",
  description: "Get started with Riz.Net in minutes. Learn how to book a repair service, track your device, or integrate with our API.",
  openGraph: {
    title: "Quick Start Guide | Riz.Net Documentation",
    description: "Step-by-step guide to get started with Riz.Net repair services and API.",
    images: ["/og.webp"],
  },
};

export default function QuickStartPage() {
  return <QuickStartClient />;
}