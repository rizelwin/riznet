"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export default function VerifyClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  
  const email = searchParams.get("email");
  const phone = searchParams.get("phone");
  const type = searchParams.get("type") || "email";
  
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (type === "email" && email) {
        const { error } = await supabase.auth.verifyOtp({
          email,
          token: otp,
          type: "email",
        });
        if (error) throw error;
      } else if (type === "phone" && phone) {
        const { error } = await supabase.auth.verifyOtp({
          phone,
          token: otp,
          type: "sms",
        });
        if (error) throw error;
      }

      toast.success("Login successful!", {
        description: "Welcome to Riz.Net",
      });

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      toast.error("Verification failed", {
        description: err.message || "Invalid code",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    
    try {
      if (type === "email" && email) {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/login/api/callback`,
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
      
      setCountdown(60);
    } catch (err: any) {
      toast.error("Failed to resend", {
        description: err.message,
      });
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-6">
      <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-slate-700/50 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl shadow-lg">
            {type === "email" ? "📧" : "📱"}
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Verify Your {type === "email" ? "Email" : "Phone"}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            We sent a {type === "email" ? "6-digit code" : "verification code"} to
            <br />
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {email || phone}
            </span>
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Enter Verification Code
            </label>
            <Input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              className="h-14 text-center text-2xl tracking-widest rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              required
              autoFocus
            />
          </div>

          <Button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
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
            disabled={resendLoading || countdown > 0}
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline"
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
          className="w-full text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          ← Back to login
        </button>
      </div>
    </div>
  );
}
