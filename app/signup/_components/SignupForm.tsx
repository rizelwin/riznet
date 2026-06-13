"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export default function SignupForm() {
  const router = useRouter();
  const supabase = createClient();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginMethod, setLoginMethod] = useState<"email" | "phone" | "password">("email");

  useEffect(() => {
    if (identifier) {
      setError(null);
    }
  }, [identifier]);

  const validateIdentifier = (value: string, method: "email" | "phone"): boolean => {
    if (method === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (method === "phone") {
      return /^\+?\d{10,15}$/.test(value.replace(/\s/g, ""));
    }
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (loginMethod !== "password" && !validateIdentifier(identifier, loginMethod)) {
        throw new Error(`Invalid ${loginMethod} format`);
      }

      if (loginMethod === "password") {
        if (!identifier.includes("@")) {
          throw new Error("Please use a valid email address for password login.");
        }

        const { error } = await supabase.auth.signInWithPassword({
          email: identifier,
          password: password,
        });

        if (error) throw error;

        toast.success("Account created successfully!");
        router.push("/login?signup=success");
        router.refresh();
      } else if (loginMethod === "email") {
        const { error } = await supabase.auth.signInWithOtp({
          email: identifier,
          options: {
            emailRedirectTo: `${window.location.origin}/login/api/callback`,
          },
        });

        if (error) throw error;

        toast.success("Check your email!", {
          description: `We sent a magic link to ${identifier}`,
        });

        router.push(`/login/verify?email=${encodeURIComponent(identifier)}&type=email`);
      } else if (loginMethod === "phone") {
        const { error } = await supabase.auth.signInWithOtp({
          phone: identifier.replace(/\s/g, ""),
        });

        if (error) throw error;

        toast.success("Check your phone!", {
          description: `We sent a verification code to ${identifier}`,
        });

        router.push(`/login/verify?phone=${encodeURIComponent(identifier)}&type=phone`);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      const message = err.message || "Failed to send verification code";
      setError(message);
      toast.error("Login failed", {
        description: message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      {/* Method Toggle */}
      <div className="auth-method-toggle">
        <button
          type="button"
          onClick={() => setLoginMethod("email")}
          className={`auth-method-btn ${loginMethod === "email" ? "active" : ""}`}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod("phone")}
          className={`auth-method-btn ${loginMethod === "phone" ? "active" : ""}`}
        >
          Phone
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod("password")}
          className={`auth-method-btn ${loginMethod === "password" ? "active" : ""}`}
        >
          Password
        </button>
      </div>

      {/* Identifier Input */}
      <div className="auth-field">
        <label className="auth-label">
          {loginMethod === "phone" ? "Phone Number" : "Email Address"}
        </label>
        <div className="auth-input-wrapper">
          <input
            type={loginMethod === "phone" ? "tel" : "email"}
            placeholder={loginMethod === "phone" ? "+62 " : "name@example.com"}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="auth-input"
            disabled={loading}
            required
            autoComplete={loginMethod === "phone" ? "tel" : "email"}
          />
        </div>
      </div>

      {/* Password Input */}
      {loginMethod === "password" && (
        <div className="auth-field">
          <label className="auth-label">Password</label>
          <div className="auth-input-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
              style={{ paddingRight: "3rem" }}
              disabled={loading}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="auth-password-toggle"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="auth-error">
          <span>⚠️</span> {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !identifier}
        className="auth-submit"
      >
        {loading ? (
          <>
            <div className="auth-spinner" />
            <span>Sending...</span>
          </>
        ) : loginMethod === "password" ? (
          "Sign Up"
        ) : (
          `Send ${loginMethod === "email" ? "Magic Link" : "OTP Code"}`
        )}
      </button>

      {/* Forgot Password */}
      {loginMethod === "password" && password && (
        <button
          type="button"
          onClick={() => router.push("/forgot-password")}
          className="auth-forgot"
        >
          Already have an account? [Log in](/login)
        </button>
      )}

      {/* Helper Text */}
      <p className="auth-helper">
        {loginMethod === "password"
          ? "By signing in, you agree to our Terms and Privacy Policy"
          : loginMethod === "email"
          ? "We'll send a magic link to your email for instant login"
          : "We'll send a 6-digit verification code via SMS"
        }
      </p>
    </form>
  );
}
