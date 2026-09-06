// app/auth/verify/VerifyClient.tsx


"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export default function VerifyClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const inputRef = useRef<HTMLInputElement>(null);
  
  const email = searchParams.get("email");
  const phone = searchParams.get("phone");
  const type = searchParams.get("type") || "email";
  
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (type === "email" && !email) {
      console.error('[VerifyClient] ❌ Missing email parameter');
      toast.error("Invalid verification link", {
        description: "Email address is missing. Please try logging in again.",
      });
      router.push("/login");
      return;
    }
    
    if (type === "phone" && !phone) {
      console.error('[VerifyClient] ❌ Missing phone parameter');
      toast.error("Invalid verification link", {
        description: "Phone number is missing. Please try logging in again.",
      });
      router.push("/login");
      return;
    }

    const savedCountdown = sessionStorage.getItem('otp_countdown');
    const savedTimestamp = sessionStorage.getItem('otp_countdown_timestamp');
    
    if (savedCountdown && savedTimestamp) {
      const elapsed = Math.floor((Date.now() - parseInt(savedTimestamp)) / 1000);
      const remaining = parseInt(savedCountdown) - elapsed;
      
      if (remaining > 0) {
        setCountdown(remaining);
      } else {
        sessionStorage.removeItem('otp_countdown');
        sessionStorage.removeItem('otp_countdown_timestamp');
      }
    }
  }, [email, phone, type, router]);

  useEffect(() => {
    if (countdown > 0) {
      sessionStorage.setItem('otp_countdown', countdown.toString());
      sessionStorage.setItem('otp_countdown_timestamp', Date.now().toString());
      
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      sessionStorage.removeItem('otp_countdown');
      sessionStorage.removeItem('otp_countdown_timestamp');
    }
  }, [countdown]);

  const performVerification = useCallback(async () => {
    if (otp.length !== 6 || loading) return;

    setLoading(true);
    setError(null);

    try {
      console.log('[VerifyClient] Verifying OTP...');
      
      // ⚠️ OTP verification masih pakai Supabase Auth (hybrid approach)
      let verifyResult;
      
      if (type === "email" && email) {
        const { data, error } = await supabase.auth.verifyOtp({
          email,
          token: otp,
          type: "email",
        });
        verifyResult = { data, error };
      } else if (type === "phone" && phone) {
        const { data, error } = await supabase.auth.verifyOtp({
          phone,
          token: otp,
          type: "sms",
        });
        verifyResult = { data, error };
      }

      if (verifyResult?.error) {
        console.error('[VerifyClient] ❌ Verification failed:', verifyResult.error.message);
        throw verifyResult.error;
      }

      // ✅ Cek apakah verification berhasil dengan cek data
      if (!verifyResult?.data?.session && !verifyResult?.data?.user) {
        console.error('[VerifyClient] ❌ No session/user after verification');
        throw new Error("Verification succeeded but no session was created");
      }

      console.log('[VerifyClient] ✅ Verification successful');
      
      toast.success("Login successful!", {
        description: "Welcome to Riz.Net",
      });

      sessionStorage.removeItem('otp_countdown');
      sessionStorage.removeItem('otp_countdown_timestamp');

      setTimeout(() => {
        router.replace("/dashboard");
        setTimeout(() => {
          router.refresh();
        }, 100);
      }, 500);
      
    } catch (err: any) {
      console.error("[VerifyClient] ❌ Error:", err);
      let message = "Verification failed";
      
      if (err.message?.includes("Token has expired") || err.message?.includes("expired")) {
        message = "Code has expired. Please request a new one.";
      } else if (err.message?.includes("Token is invalid") || err.message?.includes("invalid")) {
        message = "Invalid code. Please check and try again.";
      } else if (err.message?.includes("Too many requests")) {
        message = "Too many attempts. Please wait a moment.";
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error("Verification failed", {
        description: message,
        duration: 5000,
      });

      setOtp("");
      inputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  }, [otp, loading, email, phone, type, router, supabase]);

  useEffect(() => {
    if (otp.length === 6 && !loading) {
      console.log('[VerifyClient] ✅ Auto-submitting OTP');
      performVerification();
    }
  }, [otp, loading, performVerification]);

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    
    if (pastedData.length === 6) {
      setOtp(pastedData);
      console.log('[VerifyClient] 📋 OTP pasted:', pastedData);
    } else {
      toast.error("Invalid code", {
        description: "Please paste a valid 6-digit code",
      });
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit code");
      return;
    }

    await performVerification();
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    
    setResendLoading(true);
    setError(null);
    
    try {
      console.log('[VerifyClient] 📤 Resending OTP...');
      
      // ⚠️ Resend OTP masih pakai Supabase Auth (hybrid approach)
      if (type === "email" && email) {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: false,
          },
        });
        if (error) throw error;
        
        toast.success("Code resent!", {
          description: "Check your email for the new code",
        });
      } else if (type === "phone" && phone) {
        const { error } = await supabase.auth.signInWithOtp({
          phone,
        });
        if (error) throw error;
        
        toast.success("Code resent!", {
          description: "Check your phone for the new code",
        });
      }
      
      console.log('[VerifyClient] ✅ OTP resent successfully');
      setCountdown(60);
      setOtp("");
      inputRef.current?.focus();
      
    } catch (err: any) {
      console.error("[VerifyClient] ❌ Resend error:", err);
      
      let message = "Failed to resend code";
      
      if (err.message?.includes("Too many requests")) {
        message = "Please wait before requesting another code";
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error("Failed to resend", {
        description: message,
        duration: 5000,
      });
    } finally {
      setResendLoading(false);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
    setError(null);
    
    if (value.length > 0 && value.length < 6) {
      console.log(`[VerifyClient] 📝 OTP input: ${value.length}/6 digits`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-6">
      <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-slate-700/50 space-y-6">
      
        <div className="text-center space-y-3">
          <div 
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl shadow-lg"
            aria-hidden="true"
          >
            {type === "email" ? "📧" : "📱"}
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Verify Your {type === "email" ? "Email" : "Phone"}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            We sent a {type === "email" ? "6-digit code" : "verification code"} to
            <br/>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {type === "email" ? email : phone}
            </span>
          </p>
        </div>

        {error && (
          <div 
            className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm"
            role="alert"
            aria-live="polite"
          >
            <div className="flex items-start gap-2">
              <svg 
                className="w-5 h-5 flex-shrink-0 mt-0.5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 8v4m0 4h.01M21 12a9 9 0 1118 0 9 9 0 01-18 0z" 
                />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-2">
            <label 
              htmlFor="otp-input"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Enter Verification Code
            </label>
            <Input
              ref={inputRef}
              id="otp-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="000000"
              value={otp}
              onChange={handleOtpChange}
              onPaste={handlePaste}
              maxLength={6}
              className={`h-14 text-center text-2xl tracking-widest rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all ${
                error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
              }`}
              required
              autoFocus
              disabled={loading}
              autoComplete="one-time-code"
              aria-label="Enter 6-digit verification code"
              aria-describedby="otp-description"
            />
            <p 
              id="otp-description"
              className="text-xs text-slate-500 dark:text-slate-400 text-center"
            >
              {otp.length > 0 ? `${otp.length}/6 digits` : "Enter the 6-digit code"}
            </p>
          </div>

          <Button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Verify code and login"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg 
                  className="animate-spin h-5 w-5" 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4" 
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
                  />
                </svg>
                <span>Verifying...</span>
              </span>
            ) : (
              "Verify Code"
            )}
          </Button>
        </form>

        <div className="text-center space-y-3">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Didn't receive the code?
          </p>
          <button
            onClick={handleResend}
            disabled={resendLoading || countdown > 0 || loading}
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline transition-all"
            aria-label={countdown > 0 ? `Resend code in ${countdown} seconds` : "Resend verification code"}
          >
            {countdown > 0
              ? `Resend in ${countdown}s`
              : resendLoading
              ? "Sending..."
              : "Resend Code"}
          </button>
        </div>

        <button
          onClick={() => router.back()}
          disabled={loading}
          className="w-full text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Go back to login page"
        >
          ← Back to login
        </button>
      </div>
    </div>
  );
}