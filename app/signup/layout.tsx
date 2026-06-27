import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "../login/auth.css";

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
    "Create your Riz.Net account to access professional repair services, track your devices, and get 24/7 support.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "Sign up for Riz.Net",
    description: "Join our community of tech enthusiasts and professionals",
    type: "website",
    locale: "en_US",
    siteName: "Riz.Net",
    images: [
      {
        url: "/og/signup.jpg",
        width: 1200,
        height: 630,
        alt: "Riz.Net Signup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign up for Riz.Net",
    description: "Join our community of tech enthusiasts and professionals",
    images: ["/og/signup.jpg"],
    creator: "@rizelwinhaner",
  },
  alternates: {
    canonical: "/signup",
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-layout-root">
      <div className="auth-ambient-bg" aria-hidden="true">
        <div className="ambient-blob blob-1"/>
        <div className="ambient-blob blob-2"/>
        <div className="ambient-blob blob-3"/>
        <div className="ambient-grid"/>
      </div>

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