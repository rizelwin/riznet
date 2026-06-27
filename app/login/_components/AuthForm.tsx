'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { getAuthCallbackUrl, isNativeApp } from "@/lib/auth-utils";

export default function AuthForm() {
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

        console.log('[AuthForm] 🔐 Attempting password login...');
        
        const { data, error } = await supabase.auth.signInWithPassword({
          email: identifier,
          password: password,
        });

        if (error) {
          console.error('[AuthForm] ❌ Password login failed:', error.message);
          throw error;
        }

        if (!data.session) {
          console.error('[AuthForm] ❌ No session returned');
          throw new Error("Login succeeded but no session was created");
        }

        console.log('[AuthForm] ✅ Password login successful:', data.user?.email);
        
        toast.success("Welcome back!", {
          description: "Redirecting to dashboard...",
        });

        setTimeout(() => {
          router.push("/dashboard");
          setTimeout(() => {
            router.refresh();
          }, 100);
        }, 500);
        
      } else if (loginMethod === "email") {
        console.log('[AuthForm] 📧 Sending magic link to:', identifier);
        
        const { error } = await supabase.auth.signInWithOtp({
          email: identifier,
          options: {
            emailRedirectTo: getAuthCallbackUrl('/auth/mobile-callback'),
          },
        });

        if (error) {
          console.error('[AuthForm] ❌ Magic link failed:', error.message);
          throw error;
        }

        console.log('[AuthForm] ✅ Magic link sent successfully');
        
        toast.success("Check your email!", {
          description: `We sent a magic link to ${identifier}`,
          duration: 5000,
        });

        router.push(`/login/verify?email=${encodeURIComponent(identifier)}&type=email`);
        
      } else if (loginMethod === "phone") {
        console.log('[AuthForm] 📱 Sending OTP to:', identifier);
        
        const { error } = await supabase.auth.signInWithOtp({
          phone: identifier.replace(/\s/g, ""),
        });

        if (error) {
          console.error('[AuthForm] ❌ OTP send failed:', error.message);
          throw error;
        }

        console.log('[AuthForm] ✅ OTP sent successfully');
        
        toast.success("Check your phone!", {
          description: `We sent a verification code to ${identifier}`,
          duration: 5000,
        });

        router.push(`/login/verify?phone=${encodeURIComponent(identifier)}&type=phone`);
      }
      
    } catch (err: any) {
      console.error("[AuthForm] ❌ Login error:", err);
    
      let message = "Failed to login";
      
      if (err.message?.includes("Invalid login credentials")) {
        message = "Invalid email or password";
      } else if (err.message?.includes("Email not confirmed")) {
        message = "Please verify your email address first";
      } else if (err.message?.includes("Too many requests")) {
        message = "Too many attempts. Please try again later";
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error("Login failed", {
        description: message,
        duration: 5000,
      });
    } finally {
      if (loginMethod !== "password" || error) {
        setLoading(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <div className="auth-method-toggle">
        <button
          type="button"
          onClick={() => setLoginMethod("email")}
          className={`auth-method-btn ${loginMethod === "email" ? "active" : ""}`}
          disabled={loading}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod("phone")}
          className={`auth-method-btn ${loginMethod === "phone" ? "active" : ""}`}
          disabled={loading}
        >
          Phone
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod("password")}
          className={`auth-method-btn ${loginMethod === "password" ? "active" : ""}`}
          disabled={loading}
        >
          Password
        </button>
      </div>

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
              disabled={loading}
            >
              {showPassword ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="auth-error">
          <span>⚠️</span> {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !identifier}
        className="auth-submit"
      >
        {loading ? (
          <>
            <div className="auth-spinner"/>
            <span>
              {loginMethod === "password" ? "Signing in..." : "Sending..."}
            </span>
          </>
        ) : loginMethod === "password" ? (
          "Sign In"
        ) : (
          `Send ${loginMethod === "email" ? "Magic Link" : "OTP Code"}`
        )}
      </button>

      {loginMethod === "password" && password && (
        <button
          type="button"
          onClick={() => router.push("/forgot-password")}
          className="auth-forgot"
          disabled={loading}
        >
          Forgot password?
        </button>
      )}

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