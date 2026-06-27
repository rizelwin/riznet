import type { Metadata } from "next";
import { Suspense } from "react";
import SettingsClient from "./SettingsClient";

export const metadata: Metadata = {
  title: "Account Settings | Riz.Net",
  description: "Manage your Riz.Net account settings, profile, security, and preferences",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsLoading />}>
      <SettingsClient/>
    </Suspense>
  );
}

function SettingsLoading() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-zinc-800 rounded w-1/3"/>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-12 bg-zinc-800 rounded"/>
              ))}
            </div>
            <div className="lg:col-span-3 space-y-6">
              <div className="h-64 bg-zinc-800 rounded-xl"/>
              <div className="h-48 bg-zinc-800 rounded-xl"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}