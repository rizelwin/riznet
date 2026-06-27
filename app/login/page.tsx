import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import LoginClient from "./LoginClient";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
};

export const metadata: Metadata = {
  title: "Log in to Riz.Net | Professional Repair Services",
  description:
    "Access your Riz.Net account for repair tracking, service history, device management, and 24/7 WhatsApp consultation. ATEI-certified technician serving Jakarta & Depok.",
  keywords: [
    "riznet login",
    "repair tracking",
    "service history",
    "ATEI certified",
    "jakarta repair",
    "device management",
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
    title: "Log in to Riz.Net | Professional Repair Services",
    description:
      "Access your account for repair tracking, service history, and 24/7 consultation.",
    type: "website",
    locale: "en_US",
    siteName: "Riz.Net Official",
    url: "https://riznetofficial.com/login",
    images: [
      {
        url: "/og/login.jpg",
        width: 1200,
        height: 630,
        alt: "Log in to Riz.Net - Professional Repair Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Log in to Riz.Net",
    description:
      "Access your account for repair tracking and 24/7 consultation.",
    images: ["/og/login.jpg"],
    creator: "@rizelwinhaner",
    site: "@rizelwinhaner",
  },
  alternates: {
    canonical: "https://riznetofficial.com/login",
  },
  category: "technology",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoadingFallback/>}>
      <LoginClient/>
    </Suspense>
  );
}

function LoginLoadingFallback() {
  return (
    <div className="auth-layout-root">
      <div className="auth-ambient-bg" aria-hidden="true">
        <div className="ambient-blob blob-1"/>
        <div className="ambient-blob blob-2"/>
        <div className="ambient-blob blob-3"/>
        <div className="ambient-grid"/>
      </div>

      <div className="auth-main-container">
        <div className="auth-logo-header">
          <img
            src="/assets/logo.png"
            alt="Riz.Net Logo"
            className="auth-logo"
            width={64}
            height={64}
      />
          <h2 className="auth-brand">Riz.Net</h2>
        </div>

        <div className="glass-container">
          <div className="auth-loading-skeleton">
            <div className="skeleton-header">
              <div className="skeleton-line title"/>
              <div className="skeleton-line subtitle"/>
            </div>

            <div className="skeleton-tabs">
              <div className="skeleton-tab"/>
              <div className="skeleton-tab active"/>
              <div className="skeleton-tab"/>
              <div className="skeleton-tab"/>
            </div>

            <div className="skeleton-form">
              <div className="skeleton-input-group">
                <div className="skeleton-line label"/>
                <div className="skeleton-input-row">
                  <div className="skeleton-country-code"/>
                  <div className="skeleton-input"/>
                </div>
              </div>

              <div className="skeleton-button"/>

              <div className="skeleton-divider">
                <div className="skeleton-line divider-line"/>
              </div>

              <div className="skeleton-social">
                <div className="skeleton-social-btn"/>
                <div className="skeleton-social-btn"/>
                <div className="skeleton-social-btn"/>
              </div>

              <div className="skeleton-checkbox">
                <div className="skeleton-checkbox-box"/>
                <div className="skeleton-line checkbox-label"/>
              </div>
            </div>
          </div>
        </div>

        <div className="loading-indicator">
          <div className="loading-dots">
            <span/>
            <span/>
            <span/>
          </div>
          <p className="loading-text">Preparing your login experience</p>
        </div>
      </div>
    </div>
  );
}