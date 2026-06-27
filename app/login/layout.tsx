import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./auth.css";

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
  title: "Log in to Riz.Net | Professional Repair Services",
  description:
    "Access your Riz.Net account for repair tracking, service history, and 24/7 consultation.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "Log in to Riz.Net",
    description: "Access your account for professional repair services",
    type: "website",
    locale: "en_US",
    siteName: "Riz.Net",
    images: [
      {
        url: "/og/login.jpg",
        width: 1200,
        height: 630,
        alt: "Riz.Net Login",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Log in to Riz.Net",
    description: "Access your account for professional repair services",
    images: ["/og/login.jpg"],
    creator: "@rizelwinhaner",
  },
  alternates: {
    canonical: "/login",
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-layout-root">
      {/* Ambient Background Effects */}
      <div className="auth-ambient-bg" aria-hidden="true">
        <div className="ambient-blob blob-1"/>
        <div className="ambient-blob blob-2"/>
        <div className="ambient-blob blob-3"/>
        <div className="ambient-grid"/>
      </div>

      {/* Main Content Container */}
      <main className="auth-main-container">
        <Suspense
          fallback={
            <div className="auth-loading-skeleton">
              <div className="skeleton-logo"/>
              <div className="skeleton-form">
                <div className="skeleton-line"/>
                <div className="skeleton-line short"/>
                <div className="skeleton-line"/>
                <div className="skeleton-button"/>
              </div>
            </div>
          }
        >
          {children}
        </Suspense>
      </main>
    </div>
  );
}