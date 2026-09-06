import type { Metadata } from "next";
import { Suspense } from "react";
import BillingClient from "./BillingClient";

export const metadata: Metadata = {
  title: "Billing & Subscription | Account | Riz.Net",
  description: "Manage your subscription, billing history, and payment methods",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BillingPage() {
  return (
    <Suspense fallback={<BillingLoading />}>
      <BillingClient />
    </Suspense>
  );
}

function BillingLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading billing information...</p>
      </div>
    </div>
  );
}