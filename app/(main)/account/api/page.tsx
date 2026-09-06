import type { Metadata } from "next";
import { Suspense } from "react";
import ApiClient from "./ApiClient";

export const metadata: Metadata = {
  title: "API & Integrations | Account | Riz.Net",
  description: "Manage your API keys, webhooks, and third-party integrations securely",
  keywords: ["api", "api keys", "integrations", "webhooks", "developer"],
  robots: {
    index: false,
    follow: false,
  },
};

export default function ApiPage() {
  return (
    <Suspense fallback={<ApiLoading />}>
      <ApiClient />
    </Suspense>
  );
}

function ApiLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading API settings...</p>
      </div>
    </div>
  );
}