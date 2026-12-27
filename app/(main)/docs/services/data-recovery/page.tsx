import { Metadata } from "next";
import DataRecoveryClient from "./DataRecoveryClient";

export const metadata: Metadata = {
  title: "Professional Data Recovery Services | Riz.Net Documentation",
  description: "Secure and confidential data recovery for hard drives, SSDs, smartphones, and memory cards. Isolated environment, encrypted storage, and No Fix No Fee policy.",
  openGraph: {
    title: "Professional Data Recovery Services | Riz.Net",
    description: "Recover lost photos, documents, and databases from damaged drives and dead smartphones. Your privacy is our top priority.",
    images: ["/og.webp"],
  },
};

export default function DataRecoveryPage() {
  return <DataRecoveryClient />;
}