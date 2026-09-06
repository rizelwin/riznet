import type { Metadata } from "next";
import { Suspense } from "react";
import SessionsClient from "./SessionsClient";

export const metadata: Metadata = {
  title: "Active Sessions | Account | Riz.Net",
  description: "Manage your active login sessions, devices, and security",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SessionsPage() {
  return (
    <Suspense fallback={<SessionsLoading />}>
      <SessionsClient />
    </Suspense>
  );
}

function SessionsLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading sessions...</p>
      </div>
    </div>
  );
}