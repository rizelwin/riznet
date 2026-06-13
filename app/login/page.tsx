import { Metadata } from "next";
import { Suspense } from "react";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Log in to Riz.Net | Professional Repair Services",
  description:
    "Access your Riz.Net account for repair tracking, service history, and 24/7 consultation.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "riznetofficial.com/login",
  },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoadingFallback />}>
      <LoginClient />
    </Suspense>
  );
}


function LoginLoadingFallback() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>


      <div className="relative z-10 flex flex-col items-center gap-6">

        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/30 animate-pulse">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>

          <div className="absolute inset-0 -m-2">
            <div className="w-20 h-20 border-2 border-transparent border-t-red-500 border-r-pink-500 rounded-full animate-spin" />
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-white font-semibold text-lg">Loading...</p>
          <p className="text-zinc-500 text-sm">Preparing your login experience</p>
        </div>

        <div className="flex gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" />
        </div>
      </div>
    </div>
  );
}