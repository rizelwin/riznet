import type { Metadata } from "next";
import MotherboardClient from "./motherboard-client";

export const metadata: Metadata = {
  title: "Motherboard Repair Services | Riz.Net",
  description:
    "Professional motherboard repair, microsoldering, BIOS recovery, and component-level repair services by Riz.Net.",
  alternates: {
    canonical: "/docs/services/motherboard",
  },
};

export default function MotherboardPage() {
  return <MotherboardClient />;
}
