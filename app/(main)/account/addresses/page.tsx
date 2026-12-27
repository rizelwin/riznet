import type { Metadata } from "next";
import { Suspense } from "react";
import AddressesClient from "./AddressesClient";

export const metadata: Metadata = {
  title: "Addresses | Account | Riz.Net",
  description: "Manage your delivery and billing addresses",
  robots: { index: false, follow: false },
};

export default function AddressesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#00d4aa]" />
    </div>}>
      <AddressesClient />
    </Suspense>
  );
}