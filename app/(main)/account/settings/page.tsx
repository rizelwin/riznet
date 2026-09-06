import type { Metadata } from "next";
import { Suspense } from "react";
import SettingsClient from "./SettingsClient";

export const metadata: Metadata = {
  title: "Settings | Account | Riz.Net",
  description: "Complete account settings, security, privacy, data management, and activity logs",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsLoading />}>
      <SettingsClient />
    </Suspense>
  );
}

function SettingsLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading settings...</p>
      </div>
    </div>
  );
}