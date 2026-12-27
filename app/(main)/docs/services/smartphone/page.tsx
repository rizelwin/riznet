import { Metadata } from "next";
import SmartphoneClient from "./SmartphoneClient";

export const metadata: Metadata = {
  title: "Smartphone Repair Services | Riz.Net Documentation",
  description: "Professional smartphone repair services for all brands. Screen replacement, battery, IC repair, water damage recovery. 2-month warranty included.",
  openGraph: {
    title: "Smartphone Repair Services | Riz.Net",
    description: "Expert micro-soldering and component-level repair for all major smartphone brands.",
    images: ["/og.webp"],
  },
};

export default function SmartphoneRepairPage() {
  return <SmartphoneClient />;
}