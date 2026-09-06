import type { Metadata } from "next";
import { Suspense } from "react";
import TeamClient from "./TeamClient";

export const metadata: Metadata = {
  title: "Team Management | Account | Riz.Net",
  description: "Manage your team members, roles, and permissions",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TeamPage() {
  return (
    <Suspense fallback={<TeamLoading />}>
      <TeamClient />
    </Suspense>
  );
}

function TeamLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading team management...</p>
      </div>
    </div>
  );
}