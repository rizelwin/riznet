import type { Metadata } from "next";
import { Suspense } from "react";
import AppearanceClient from "./AppearanceClient";

export const metadata: Metadata = {
  title: "Appearance Settings | Account | Riz.Net",
  description: "Customize your workspace appearance, theme, colors, and UI preferences",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AppearancePage() {
  return (
    <Suspense fallback={<AppearanceLoading />}>
      <AppearanceClient />
    </Suspense>
  );
}

function AppearanceLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading appearance settings...</p>
      </div>
    </div>
  );
}