import { Metadata } from "next";
import TroubleshootingClient from "./TroubleshootingClient";

export const metadata: Metadata = {
  title: "Troubleshooting & DIY Fixes | Riz.Net Official",
  description: "Solve common smartphone, laptop, and network issues with our step-by-step troubleshooting guides. Learn when to DIY and when to call a professional.",
  openGraph: {
    title: "Troubleshooting & DIY Fixes | Riz.Net",
    description: "Free troubleshooting guides for common tech issues. Fast, reliable, and expert-verified.",
    images: ["/og.webp"],
  },
};

export default function TroubleshootingPage() {
  return <TroubleshootingClient />;
}