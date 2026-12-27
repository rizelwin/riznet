import type { Metadata } from "next";
import { Suspense } from "react";
import AccountClient from "./AccountClient";

export const metadata: Metadata = {
  title: "Account Dashboard | Riz.Net",
  description: "Manage your Riz.Net account, subscriptions, addresses, security, and preferences in one place",
  keywords: ["account", "dashboard", "profile", "settings", "billing", "security"],
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccountPage() {
  return (
    <Suspense fallback={<AccountLoading />}>
      <AccountClient />
    </Suspense>
  );
}

function AccountLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading account dashboard...</p>
      </div>
    </div>
  );
}