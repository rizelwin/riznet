import type { Metadata } from "next";
import { Suspense } from "react";
import SecurityClient from "./SecurityClient";

export const metadata: Metadata = {
  title: "Security Settings | Account | Riz.Net",
  description: "Manage your account security, two-factor authentication, sessions, and password settings",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SecurityPage() {
  return (
    <Suspense fallback={<SecurityLoading />}>
      <SecurityClient />
    </Suspense>
  );
}

function SecurityLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading security settings...</p>
      </div>
    </div>
  );
}