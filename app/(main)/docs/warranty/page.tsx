import { Metadata } from "next";
import WarrantyClient from "./WarrantyClient";

export const metadata: Metadata = {
  title: "Warranty Policy | Riz.Net Documentation",
  description: "Comprehensive 2-month hardware warranty for all repair services at Riz.Net. Learn what is covered, exclusions, and how to claim your warranty.",
  openGraph: {
    title: "Warranty Policy | Riz.Net",
    description: "We stand behind our work. All repairs include a 60-day warranty covering parts and workmanship.",
    images: ["/og.webp"],
  },
};

export default function WarrantyPage() {
  return <WarrantyClient />;
}