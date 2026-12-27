import { Metadata } from "next";
import LaptopClient from "./LaptopClient";

export const metadata: Metadata = {
  title: "Laptop & PC Repair Services | Riz.Net Documentation",
  description: "Professional laptop and PC repair services. Thermal paste renewal, SSD upgrades, keyboard replacement, OS installation. All brands supported.",
  openGraph: {
    title: "Laptop & PC Repair Services | Riz.Net",
    description: "Expert repair services for laptops and desktop PCs. From thermal throttling fixes to complete hardware upgrades.",
    images: ["/og.webp"],
  },
};

export default function LaptopRepairPage() {
  return <LaptopClient />;
}