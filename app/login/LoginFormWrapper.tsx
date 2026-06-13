"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Lock, ArrowLeft, QrCode, Smartphone } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

type OAuthProvider = "google" | "facebook";
type LoginView = "main" | "email" | "qr";

export function LoginFormWrapper() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [view, setView] = useState<LoginView>("main");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<OAuthProvider | null>(null);
  const [checking, setChecking] = useState(true);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  // Check existing session & URL params
  useEffect(() => {
    const err = searchParams.get("error");
    const message = searchParams.get("message");
    const signup = searchParams.get("signup");

    if (err) {
      const decodedError = decodeURIComponent(err).replace(/_/g, " ");
      toast.error("Login Error", { description: decodedError });
    }

    if (message) {
      toast.success(decodeURIComponent(message));
    }

    if (signup === "success") {
      toast.success("Pendaftaran berhasil!", {
        description: "Silakan cek email Anda untuk konfirmasi.",
      });
    }

    let mounted = true;
    const timeoutId = setTimeout(() => {
      if (mounted && checking) {
        console.warn("⚠️ Session check timeout");
        setChecking(false);
      }
    }, 5000);

    const checkSession = async () => {
      try {
        const supabase = createClient();
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          console.error("Session check error:", error);
          setChecking(false);
          return;
        }

        if (session) {
          console.log("✅ User already logged in, redirecting to login");
          router.replace("/dashboard");
        } else {
          setChecking(false);
        }
      } catch (error) {
        if (!mounted) return;
        console.error("Session check error:", error);
        setChecking(false);
      }
    };

    checkSession();

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
    };
  }, [router, searchParams]);

  // Generate QR code URL when QR view is active
  useEffect(() => {
    if (view === "qr") {
      const qrData = encodeURIComponent(
        `${window.location.origin}/login?method=qr&ts=${Date.now()}`
      );
      setQrCodeUrl(
        `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=ffffff&color=000000`
      );
    }
  }, [view]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("🔐 Attempting email login for:", email);

      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        console.log("✅ Login successful:", data.user.email);

        toast.success("Login berhasil!", {
          description: "Selamat datang kembali!",
        });

        router.push("/login");
      }
    } catch (err: any) {
      console.error("Login error:", err);

      let message = "Login gagal. Periksa email dan password Anda.";

      if (err.message?.includes("Invalid login credentials")) {
        message = "Email atau password salah.";
      } else if (err.message?.includes("Email not confirmed")) {
        message = "Email belum dikonfirmasi. Silakan cek inbox Anda.";
      } else if (err.message) {
        message = err.message;
      }

      toast.error("Login Gagal", { description: message });
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = async (provider: OAuthProvider) => {
    if (!agreedToTerms) {
      toast.error("Persetujuan Diperlukan", {
        description:
          "Anda harus menyetujui Ketentuan Layanan dan Kebijakan Privasi.",
      });
      return;
    }

    setOauthLoading(provider);

    try {
      console.log(`🔐 Starting OAuth login with ${provider}...`);

      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/login`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (error) throw error;

      console.log(`✅ OAuth redirect initiated for ${provider}`);

      toast.info(`Mengarahkan ke ${provider}...`, {
        description: "Silakan selesaikan autentikasi",
      });
    } catch (err: any) {
      console.error("OAuth error:", err);

      const message =
        err.message || `Login dengan ${provider} gagal. Silakan coba lagi.`;
      toast.error("OAuth Login Gagal", { description: message });

      setOauthLoading(null);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Email Diperlukan", {
        description: "Masukkan email Anda terlebih dahulu.",
      });
      return;
    }

    setLoading(true);

    try {
      console.log("📧 Sending password reset email to:", email);

      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });

      if (error) throw error;

      console.log("✅ Password reset email sent");

      toast.success("Email Terkirim", {
        description: "Cek inbox Anda untuk link reset password.",
      });
    } catch (err: any) {
      console.error("Reset password error:", err);

      const message = err.message || "Gagal mengirim reset password.";
      toast.error("Reset Password Gagal", { description: message });
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      </div>
    );
  }

  // ==================== MAIN VIEW (TikTok-style) ====================
  if (view === "main") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[400px] flex flex-col items-center">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <Image
              src="/assets/logo.png"
              alt="Riz.Net Logo"
              width={72}
              height={72}
              className="mb-3"
              priority
            />
            <h1 className="text-[28px] font-bold text-white">Log in to Riz.Net</h1>
          </div>

          {/* Primary Buttons */}
          <div className="w-full space-y-3">
            {/* Use QR Code */}
            <button
              onClick={() => setView("qr")}
              disabled={oauthLoading !== null}
              className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center gap-3 text-white font-medium transition-all duration-200 disabled:opacity-50"
            >
              <QrCode className="w-5 h-5 text-zinc-400" />
              <span>Use QR code</span>
            </button>

            {/* Use Phone or Email */}
            <button
              onClick={() => setView("email")}
              disabled={oauthLoading !== null}
              className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center gap-3 text-white font-medium transition-all duration-200 disabled:opacity-50"
            >
              <Smartphone className="w-5 h-5 text-zinc-400" />
              <span>Use phone or email</span>
            </button>

            {/* Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-800" />
              </div>
            </div>

            {/* Facebook */}
            <button
              onClick={() => handleOAuthLogin("facebook")}
              disabled={oauthLoading !== null}
              className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center gap-3 text-white font-medium transition-all duration-200 disabled:opacity-50 group"
            >
              {oauthLoading === "facebook" ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <svg
                  className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              )}
              <span>Continue with Facebook</span>
            </button>

            {/* Google */}
            <button
              onClick={() => handleOAuthLogin("google")}
              disabled={oauthLoading !== null}
              className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full flex items-center justify-center gap-3 text-white font-medium transition-all duration-200 disabled:opacity-50 group"
            >
              {oauthLoading === "google" ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              )}
              <span>Continue with Google</span>
            </button>
          </div>

          {/* Terms Checkbox */}
          <div className="mt-6 w-full">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-red-600 focus:ring-offset-0 cursor-pointer"
              />
              <span className="text-xs text-zinc-500 leading-relaxed">
                By continuing with an account located in{" "}
                <span className="font-semibold text-zinc-300">Indonesia</span>,
                you agree to our{" "}
                <a
                  href="/terms"
                  className="text-white hover:underline font-semibold"
                >
                  Terms of Service
                </a>{" "}
                and acknowledge that you have read our{" "}
                <a
                  href="/privacy"
                  className="text-white hover:underline font-semibold"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>
          </div>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-zinc-400 text-sm">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              className="text-red-500 hover:text-red-400 font-semibold transition-colors"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    );
  }

  // ==================== EMAIL/PASSWORD VIEW ====================
  if (view === "email") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[400px]">
          {/* Back Button */}
          <button
            onClick={() => setView("main")}
            className="mb-6 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>

          {/* Title */}
          <h1 className="text-[28px] font-bold text-white mb-2">Log in</h1>
          <p className="text-zinc-400 mb-8">
            Enter your email and password to continue
          </p>

          {/* Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300 text-sm">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 pl-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-zinc-300 text-sm">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  required
                  disabled={loading}
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
                disabled={loading}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Log in"
              )}
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-zinc-400 text-sm">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              className="text-red-500 hover:text-red-400 font-semibold transition-colors"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    );
  }

  // ==================== QR CODE VIEW ====================
  if (view === "qr") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[400px]">
          {/* Back Button */}
          <button
            onClick={() => setView("main")}
            className="mb-6 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>

          {/* Title */}
          <h1 className="text-[28px] font-bold text-white mb-2">
            Scan to Log in
          </h1>
          <p className="text-zinc-400 mb-8">
            Use the Riz.Net mobile app to scan this QR code
          </p>

          {/* QR Code Container */}
          <div className="flex flex-col items-center space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-2xl">
              {qrCodeUrl ? (
                <Image
                  src={qrCodeUrl}
                  alt="QR Code Login"
                  width={240}
                  height={240}
                  className="block"
                />
              ) : (
                <div className="w-60 h-60 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-black animate-spin" />
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
              <h3 className="text-white font-semibold text-sm">How to log in:</h3>
              <ol className="space-y-2 text-xs text-zinc-400">
                <li className="flex gap-2">
                  <span className="text-red-500 font-bold">1.</span>
                  <span>Open the Riz.Net app on your phone</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 font-bold">2.</span>
                  <span>Tap the QR scanner icon</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 font-bold">3.</span>
                  <span>Point your camera at the QR code above</span>
                </li>
              </ol>
            </div>

            {/* Refresh QR */}
            <button
              onClick={() => {
                const qrData = encodeURIComponent(
                  `${window.location.origin}/login?method=qr&ts=${Date.now()}`
                );
                setQrCodeUrl(
                  `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=ffffff&color=000000`
                );
                toast.info("QR code refreshed");
              }}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Refresh QR code
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}