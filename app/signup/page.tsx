import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import SignupClient from "./SignupClient";


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  title: "Sign up for Riz.Net | Join Our Community",
  description:
    "Create your Riz.Net account to access professional repair services, track your devices, manage service history, and get 24/7 WhatsApp consultation. ATEI-certified technician serving Jakarta & Depok.",
  keywords: [
    "riznet signup",
    "register riznet",
    "repair account",
    "ATEI certified technician",
    "jakarta repair service",
    "device tracking",
    "24/7 support",
  ],
  authors: [{ name: "Rizelwinhaner", url: "https://riznetofficial.com" }],
  creator: "Rizelwinhaner",
  publisher: "Riz.Net Official",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      "noimageindex": true,
    },
  },
  openGraph: {
    title: "Sign up for Riz.Net | Join Our Community",
    description:
      "Create your account for professional repair services, device tracking, and 24/7 WhatsApp consultation.",
    type: "website",
    locale: "en_US",
    siteName: "Riz.Net Official",
    url: "https://riznetofficial.com/signup",
    images: [
      {
        url: "/og/signup.jpg",
        width: 1200,
        height: 630,
        alt: "Sign up for Riz.Net - Join Our Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign up for Riz.Net",
    description:
      "Join our community of tech enthusiasts and get 24/7 professional support.",
    images: ["/og/signup.jpg"],
    creator: "@rizelwinhaner",
    site: "@rizelwinhaner",
  },
  alternates: {
    canonical: "https://riznetofficial.com/signup",
  },
  category: "technology",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupLoadingFallback/>}>
      <SignupClient/>
    </Suspense>
  );
}


function SignupLoadingFallback() {
  return (
    <div className="Riznet-login-wrapper">
      <div className="Riznet-bg-blur"/>
      <div className="Riznet-main-container">
        <div className="Riznet-modal">
          <div className="Riznet-loading">
            <div className="loading-spinner"/>
            <p className="loading-text">Loading...</p>
          </div>
        </div>
      </div>
    </div>
  );
}