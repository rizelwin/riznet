
import type { Metadata } from "next";
import MotherboardClient from "./motherboard-client";

export const metadata: Metadata = {
  title: "Motherboard Repair Services | Riz.Net",
  description:
    "Professional motherboard repair, microsoldering, BIOS recovery, short circuit diagnostics, and component-level repair services by Riz.Net.",
  alternates: {
    canonical: "/docs/services/motherboard",
  },
  openGraph: {
    title: "Motherboard Repair Services | Riz.Net",
    description:
      "Professional motherboard diagnostics and component-level repair services.",
    url: "https://riznetofficial.com/docs/services/motherboard",
    type: "website",
  },
};

export default function MotherboardPage() {
  return <MotherboardClient />;
}
