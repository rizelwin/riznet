"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/app/providers/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { Loader2, QrCode, Phone, Facebook } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import { PhoneMockup } from "@/app/login/_components/PhoneMockup";

type OAuthProvider = "google" | "facebook";
type LoginMethod = "qr" | "phone" | "email" | "facebook" | "google";

export function LoginFormWrapper() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<OAuthProvider | null>(null);
  const [checking, setChecking] = useState(true);
  const [selectedMethod, setSelectedMethod] = useState<LoginMethod | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isMobile, setIsMobile] = useState(false);


  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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
      toast.success("Signup successful!", {
        description: "Please check your email/phone for confirmation.",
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
          console.log("✅ User already logged in, redirecting to dashboard");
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
  }, [router, searchParams, checking]);

  useEffect(() => {
    if (selectedMethod === "qr") {
      const qrData = encodeURIComponent(
        `${window.location.origin}/login?method=qr&ts=${Date.now()}`
      );
      setQrCodeUrl(
        `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=18181b&color=ffffff`
      );
    }
  }, [selectedMethod]);


  const handleOAuthLogin = async (provider: OAuthProvider) => {
    setOauthLoading(provider);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (error) throw error;

      toast.info(`Redirecting to ${provider}...`);
    } catch (err: any) {
      toast.error("OAuth Login Failed", {
        description: err.message || `Login with ${provider} failed`,
      });
      setOauthLoading(null);
    }
  };

  const handleMethodSelect = (method: LoginMethod) => {
    if (method === "facebook") {
      handleOAuthLogin("facebook");
    } else if (method === "google") {
      handleOAuthLogin("google");
    } else if (method === "phone" || method === "email") {
      router.push(`/login?method=${method}`);
    } else {
      setSelectedMethod(method);
    }
  };


  if (checking || authLoading) {
    return (
      <div className="Riznet-modal-container">
        <div className="Riznet-modal">
          <div className="Riznet-loading">
            <Loader2 className="w-8 h-8 animate-spin text-white"/>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="Riznet-login-wrapper">
      <div className="Riznet-bg-blur"/>
      <div className="Riznet-main-container">
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:block"
          >
            <PhoneMockup/>
          </motion.div>
        )}


        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="Riznet-modal"
        >
 
          <button
            onClick={() => router.push("/")}
            className="Riznet-close-btn"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z"/>
            </svg>
          </button>

          <div className="Riznet-modal-header">
            <h2 className="Riznet-modal-title">Log in to Riz.Net</h2>
          </div>

          <div className="Riznet-login-methods">

            <AnimatePresence mode="wait">
              {selectedMethod === "qr" ? (
                <motion.div
                  key="qr-view"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="qr-code-view"
                >
                  <div className="qr-code-container">
                    {qrCodeUrl ? (
                      <Image
                        src={qrCodeUrl}
                        alt="QR Code"
                        width={240}
                        height={240}
                        className="qr-code-image"
                  />
                    ) : (
                      <div className="qr-loading">
                        <Loader2 className="w-8 h-8 animate-spin"/>
                      </div>
                    )}
                  </div>
                  <p className="qr-instruction">Scan QR code with Riz.Net app</p>
                  <button
                    onClick={() => setSelectedMethod(null)}
                    className="back-to-methods"
                  >
                    Back to methods
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="methods"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="methods-list"
                >

                  <button
                    onClick={() => handleMethodSelect("qr")}
                    disabled={loading || oauthLoading !== null}
                    className="Riznet-method-button primary"
                  >
                    <QrCode className="w-5 h-5"/>
                    <span>Use QR code</span>
                    <span className="last-used-badge">Last used</span>
                  </button>


                  <button
                    onClick={() => handleMethodSelect("phone")}
                    disabled={loading || oauthLoading !== null}
                    className="Riznet-method-button"
                  >
                    <Phone className="w-5 h-5"/>
                    <span>Use phone or email</span>
                  </button>


                  <button
                    onClick={() => handleMethodSelect("facebook")}
                    disabled={loading || oauthLoading !== null}
                    className="Riznet-method-button social"
                  >
                    {oauthLoading === "facebook" ? (
                      <Loader2 className="w-5 h-5 animate-spin"/>
                    ) : (
                      <Facebook className="w-5 h-5 text-blue-500"/>
                    )}
                    <span>Continue with Facebook</span>
                  </button>

                  <button
                    onClick={() => handleMethodSelect("google")}
                    disabled={loading || oauthLoading !== null}
                    className="Riznet-method-button social"
                  >
                    {oauthLoading === "google" ? (
                      <Loader2 className="w-5 h-5 animate-spin"/>
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="Riznet-terms">
            <p>
              By continuing with an account located in{" "}
              <strong>Indonesia</strong>, you agree to our{" "}
              <a href="/terms" className="Riznet-link">
                Terms of Service
              </a>{" "}
              and acknowledge that you have read our{" "}
              <a href="/privacy" className="Riznet-link">
                Privacy Policy
              </a>
              .
            </p>
          </div>


          <div className="Riznet-signup">
            <p>
              Don&apos;t have an account?{" "}
              <a href="/signup" className="Riznet-link-highlight">
                Sign up
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}