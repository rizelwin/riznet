"use client";

import Link from "next/link";

interface AuthToggleProps {
  mode: "login" | "signup";
}

export default function AuthToggle({ mode }: AuthToggleProps) {
  if (mode === "login") {
    return (
      <p>
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="auth-link">
          Sign up
        </Link>
      </p>
    );
  }

  return (
    <p>
      Already have an account?{" "}
      <Link href="/login" className="auth-link">
        Log in
      </Link>
    </p>
  );
}