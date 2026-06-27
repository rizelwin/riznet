"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import RizNetLoginWrapper from "./_components/RizNetLoginWrapper";

export type LoginView = "form" | "qrcode";

export default function LoginClient() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      console.log("✅ User logged in, redirecting to dashboard");
      setTimeout(() => {
        router.push("/dashboard");
      }, 100);
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="auth-loading-skeleton">
        <div className="skeleton-logo"/>
        <div className="skeleton-form">
          <div className="skeleton-line"/>
          <div className="skeleton-line short"/>
          <div className="skeleton-button"/>
        </div>
      </div>
    );
  }

  return <RizNetLoginWrapper view="form" setView={() => {}}/>;
}