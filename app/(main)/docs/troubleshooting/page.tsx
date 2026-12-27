import { Metadata } from "next";
import TroubleshootingClient from "./TroubleshootingClient";

export const metadata: Metadata = {
  title: "Troubleshooting Guide | Riz.Net Documentation",
  description: "DIY troubleshooting guides for common smartphone, laptop, and network issues. Learn how to diagnose and fix basic problems before booking a professional repair.",
  openGraph: {
    title: "Troubleshooting Guide | Riz.Net",
    description: "Step-by-step DIY fixes for common tech issues. Save time and money with our expert troubleshooting guides.",
    images: ["/og.webp"],
  },
};

export default function TroubleshootingPage() {
  return <TroubleshootingClient />;
}