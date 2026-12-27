import type { Metadata } from "next";
import { Suspense } from "react";
import CommunityClient from "./CommunityClient";

export const metadata: Metadata = {
  title: "Community | Riz.Net",
  description: "Join the Riz.Net community, connect with developers, share knowledge, and grow together",
  keywords: ["community", "developers", "forum", "discussion", "riznet"],
};

export default function CommunityPage() {
  return (
    <Suspense fallback={<CommunityLoading />}>
      <CommunityClient />
    </Suspense>
  );
}

function CommunityLoading() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00d4aa] mx-auto" />
        <p className="text-zinc-400 text-sm">Loading community...</p>
      </div>
    </div>
  );
}