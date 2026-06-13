import { Metadata } from "next";
import { Suspense } from "react";
import SignupClient from "./SignupClient";

export const metadata: Metadata = {
  title: "Sign up for Riz.Net | Create Account",
  description: "Create your Riz.Net account for repair tracking, service history, and 24/7 consultation.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black dark:border-white" />
        </div>
      }
    >
      <SignupClient />
    </Suspense>
  );
}
