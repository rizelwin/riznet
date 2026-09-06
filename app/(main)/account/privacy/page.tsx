import type { Metadata } from "next";
import { Suspense } from "react";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy & Data | Account | Riz.Net",
  description: "Manage your privacy settings, export your data, and control how your information is used",
  keywords: ["privacy", "data", "export", "delete account", "GDPR", "security"],
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPage() {
  return (
    <Suspense fallback={<PrivacyLoading />}>
      <PrivacyClient />
    </Suspense>
  );
}

function PrivacyLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading privacy settings...</p>
      </div>
    </div>
  );
}