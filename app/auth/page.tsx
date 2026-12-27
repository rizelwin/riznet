"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Loader2, QrCode, User, X } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "@/hooks/useAuth";
import LoginForm from "./_components/LoginForm";
import { SignupForm } from "./_components/SignupForm";
import { QRCodeLogin } from "./_components/QRCodeLogin";
import { SocialAuth } from "./_components/SocialAuth";

type AuthMode = "login" | "signup" | "qr";

const VALID_MODES: AuthMode[] = ["login", "signup", "qr"];

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loading: authLoading, error: authError } = useAuth();
  
  const [mode, setMode] = useState<AuthMode>("login");
  const [lastUsed, setLastUsed] = useState<AuthMode | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    setIsClient(true);
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const modeParam = searchParams.get("mode");
    if (modeParam && VALID_MODES.includes(modeParam as AuthMode)) {
      setMode(modeParam as AuthMode);
    }
    
    try {
      const saved = localStorage.getItem("lastLoginMethod");
      if (saved && VALID_MODES.includes(saved as AuthMode)) {
        setLastUsed(saved as AuthMode);
      }
    } catch (err) {
      console.warn('[AuthPage] localStorage not available:', err);
    }
  }, [searchParams, isClient]);

  useEffect(() => {
    if (authError && mountedRef.current) {
      toast.error(authError.message || "Authentication error");
    }
  }, [authError]);

  const handleModeChange = (newMode: AuthMode) => {
    if (!mountedRef.current) return;
    
    setMode(newMode);
    
    if (isClient) {
      try {
        localStorage.setItem("lastLoginMethod", newMode);
      } catch (err) {
        console.warn('[AuthPage] Failed to save to localStorage:', err);
      }
    }
    
    setLastUsed(newMode);
    
    const params = new URLSearchParams();
    if (newMode !== "login") {
      params.set("mode", newMode);
    }
    
    const queryString = params.toString();
    router.push(queryString ? `/auth?${queryString}` : "/auth", { scroll: false });
  };

  const handleClose = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const handleShowLoginForm = () => {
    setShowLoginForm(true);
  };

  const handleHideLoginForm = () => {
    setShowLoginForm(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#00d4aa] mx-auto" />
          <p className="text-gray-400 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 212, 170, 0.1) 0%, transparent 50%)'
          }}
        />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.5) 100%)'
          }}
        />
      </div>

      <button
        onClick={handleClose}
        className="absolute top-4 right-4 z-50 p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Close authentication page"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
        className="relative z-10 w-full max-w-md bg-[#1e1f22]/95 border border-[#2f3136] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto backdrop-blur-xl"
        style={{
          boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.05), 0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <div className="sticky top-0 z-10 flex items-center justify-center px-6 py-6 border-b border-[#2f3136] bg-[#1e1f22]/95 backdrop-blur-xl">
          <div className="relative w-16 h-16">
            <Image
              src="/logo.webp"
              alt="RizNet Official"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="p-6 space-y-3">
          <AnimatePresence mode="wait">
            {mode === "qr" ? (
              <motion.div
                key="qr"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <QRCodeLogin onBack={() => handleModeChange("login")} />
              </motion.div>
            ) : mode === "signup" ? (
              <motion.div
                key="signup"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <SignupForm />
              </motion.div>
            ) : (
              <motion.div
                key="login"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 overflow-hidden"
              >
                {!showLoginForm && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleModeChange("qr")}
                      className="w-full relative flex items-center justify-center gap-3 px-6 py-4 bg-[#2f3136] hover:bg-[#36393f] border border-[#202225] rounded-2xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
                      aria-label="Login with QR code"
                    >
                      {lastUsed === "qr" && (
                        <span className="absolute -top-2 -right-2 px-2 py-1 bg-[#00d4aa] text-black text-xs font-bold rounded-full shadow-lg">
                          Last used
                        </span>
                      )}
                      <QrCode className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                      <span className="text-gray-200 font-medium">Use QR code</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleShowLoginForm}
                      className="w-full relative flex items-center justify-center gap-3 px-6 py-4 bg-[#2f3136] hover:bg-[#36393f] border border-[#202225] rounded-2xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
                      aria-label="Login with phone or email"
                    >
                      {lastUsed === "login" && (
                        <span className="absolute -top-2 -right-2 px-2 py-1 bg-[#00d4aa] text-black text-xs font-bold rounded-full shadow-lg">
                          Last used
                        </span>
                      )}
                      <User className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                      <span className="text-gray-200 font-medium">Use phone or email</span>
                    </motion.button>

                    <SocialAuth />
                  </>
                )}

                <AnimatePresence>
                  {showLoginForm && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <LoginForm onBack={handleHideLoginForm} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {!showLoginForm && (
                  <>
                    <div className="text-center pt-4 border-t border-[#2f3136] mt-4">
                      <span className="text-sm text-gray-400">Don't have an account? </span>
                      <button
                        onClick={() => handleModeChange("signup")}
                        className="text-sm text-[#00d4aa] hover:text-[#00b894] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 rounded px-2 py-1"
                      >
                        Sign up
                      </button>
                    </div>

                    <div className="text-center pt-2 pb-2">
                      <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} Riz.Net Official
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#00d4aa] mx-auto" />
          <p className="text-gray-400 font-medium">Loading...</p>
        </div>
      </div>
    }>
      <AuthPageContent />
    </Suspense>
  );
}