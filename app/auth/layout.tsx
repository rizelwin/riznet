import type { Metadata } from "next";
import { AuthClientWrapper } from './AuthClientWrapper';
import '../globals.css';

export const metadata: Metadata = {
  title: {
    default: "Login & Daftar - Riz.Net Official",
    template: "%s | Riz.Net Auth",
  },
  description:
    "Login atau buat akun Riz.Net untuk akses tracking servis, konsultasi 24/7, dan layanan profesional dari teknisi tersertifikasi ATEI.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: {
    canonical: "/auth",
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-layout-root">
      <div className="auth-ambient-bg" aria-hidden="true">
        <div className="ambient-blob blob-1" />
        <div className="ambient-blob blob-2" />
        <div className="ambient-blob blob-3" />
        <div className="ambient-grid" />
      </div>
      <main className="auth-main-container">
        <AuthClientWrapper>
          {children}
        </AuthClientWrapper>
      </main>
    </div>
  );
}