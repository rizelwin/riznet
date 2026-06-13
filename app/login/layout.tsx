import type { Metadata } from "next";
import "./auth.css";

export const metadata: Metadata = {
  title: "Log in to Riz.Net | Professional Repair Services",
  description: "Access your Riz.Net account for repair tracking, service history, and 24/7 consultation.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
