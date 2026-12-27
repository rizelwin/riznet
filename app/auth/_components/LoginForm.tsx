'use client';

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Mail, Phone, Lock } from "lucide-react";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import PhoneNumberInput from "./PhoneNumberInput";
import { PasswordInput } from "./PasswordInput";
import VerificationCodeInput from "./VerificationCodeInput";
import TermsCheckbox from "./TermsCheckbox";
import LoginMethodTabs, { type LoginMethod } from "./LoginMethodTabs";
import { usePhoneNumberValidation } from "@/lib/hooks/usePhoneNumberValidation";
import { normalizeToInternational } from "@/lib/utils/phoneFormatter";
import { sanitizeErrorMessage } from "@/lib/utils/errors";

type AuthStep = "input" | "verification";
type LoginMode = "otp" | "password";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

interface LoginFormProps {
  onBack?: () => void;
}

export default function LoginForm({ onBack }: LoginFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const mountedRef = useRef(true);
  const isVerifyingRef = useRef(false);

  const [method, setMethod] = useState<LoginMethod>("phone");
  const [step, setStep] = useState<AuthStep>("input");
  const [loginMode, setLoginMode] = useState<LoginMode>("otp");

  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const phoneValidation = usePhoneNumberValidation(phoneNumber, countryCode);
  const fullPhoneNumber = normalizeToInternational(phoneNumber, countryCode);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        if (mountedRef.current) setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  useEffect(() => {
    if (otpCode.length === OTP_LENGTH && step === "verification" && !isLoading && !isVerifyingRef.current) {
      handleVerifyOTP();
    }
  }, [otpCode, step, isLoading]);

  const handleVerifyOTP = useCallback(async () => {
    if (isVerifyingRef.current) return;

    if (otpCode.length !== OTP_LENGTH) {
      toast.error("Kode OTP harus 6 digit");
      return;
    }

    isVerifyingRef.current = true;
    setIsLoading(true);

    try {
      const verifyPayload = method === "phone"
        ? { phone: fullPhoneNumber, token: otpCode, type: "sms" as const }
        : { email, token: otpCode, type: "email" as const };

      const { data: verifyData, error } = await supabase.auth.verifyOtp(verifyPayload);
      
      if (error) {
        throw error;
      }

      if (!verifyData.user) {
        throw new Error('No user data after OTP verification');
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('id, email, role, full_name, is_active')
        .eq('id', verifyData.user.id)
        .maybeSingle();

      if (profile?.is_active === false) {
        throw new Error('Account is deactivated');
      }

      toast.success("Login berhasil!", { description: "Selamat datang kembali" });

      setTimeout(() => {
        if (mountedRef.current) {
          router.replace("/dashboard");
        }
      }, 1000);
    } catch (err: any) {
      console.error('[LoginForm] Verify OTP error:', err);
      const errorMessage = sanitizeErrorMessage(err.message || "Verifikasi gagal");
      toast.error("Verifikasi gagal", { description: errorMessage });
      if (mountedRef.current) setOtpCode("");
    } finally {
      if (mountedRef.current) setIsLoading(false);
      isVerifyingRef.current = false;
    }
  }, [otpCode, method, fullPhoneNumber, email, router, supabase]);

  const handleSendPhoneOTP = async () => {
    if (!phoneValidation.isValid) {
      toast.error("Nomor tidak valid", { description: phoneValidation.errorMessage });
      return;
    }
    if (!agreedToTerms) {
      toast.error("Setujui syarat & ketentuan");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: fullPhoneNumber,
        options: { channel: "sms" },
      });
      
      if (error) {
        throw error;
      }

      if (mountedRef.current) {
        setStep("verification");
        setCountdown(RESEND_COOLDOWN_SECONDS);
      }

      toast.success("Kode OTP terkirim", { description: `Ke ${fullPhoneNumber}` });
    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Gagal mengirim OTP");
      toast.error("Gagal mengirim OTP", { description: errorMessage });
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  const handleSendEmailOTP = async () => {
    if (!email) {
      toast.error("Email wajib diisi");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Format email tidak valid");
      return;
    }

    if (!agreedToTerms) {
      toast.error("Setujui syarat & ketentuan");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false },
      });
      
      if (error) {
        throw error;
      }

      if (mountedRef.current) {
        setStep("verification");
        setCountdown(RESEND_COOLDOWN_SECONDS);
      }

      toast.success("Kode OTP terkirim", { description: `Ke ${email}` });
    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Gagal mengirim OTP");
      toast.error("Gagal mengirim OTP", { description: errorMessage });
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Email dan password wajib diisi");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Format email tidak valid");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error('No user data after login');
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('id, email, role, full_name, is_active')
        .eq('id', data.user.id)
        .maybeSingle();

      if (profile?.is_active === false) {
        await supabase.auth.signOut();
        throw new Error('Account is deactivated');
      }

      toast.success("Login berhasil!");

      setTimeout(() => {
        if (mountedRef.current) {
          router.replace("/dashboard");
        }
      }, 1000);
    } catch (err: any) {
      console.error('[LoginForm] Password login error:', err);
      const errorMessage = sanitizeErrorMessage(err.message || "Login gagal");
      toast.error("Login gagal", { description: errorMessage });
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  const handleResendOTP = () => {
    if (countdown > 0) return;
    if (method === "phone") handleSendPhoneOTP();
    else handleSendEmailOTP();
  };

  const switchToPasswordMode = () => {
    setLoginMode("password");
    setStep("input");
    setOtpCode("");
  };

  const switchToOTPMode = () => {
    setLoginMode("otp");
    setPassword("");
  };

  const handleBack = () => {
    setStep("input");
    setOtpCode("");
    setLoginMode("otp");
    setPassword("");
    setPhoneNumber("");
    setEmail("");
    setAgreedToTerms(false);
    if (onBack) onBack();
  };

  return (
    <div className="w-full">
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          {step === "verification" ? "Verifikasi Kode OTP" : "Masuk ke Akun"}
        </h2>
        <p className="text-sm text-gray-400">
          {step === "verification"
            ? `Kode terkirim ke ${method === "phone" ? fullPhoneNumber : email}`
            : loginMode === "password"
            ? "Masuk dengan email dan password"
            : "Pilih metode login yang Anda inginkan"}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {loginMode === "password" ? (
          <motion.div
            key="password"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <button
              type="button"
              onClick={switchToOTPMode}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke login OTP
            </button>

            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 bg-[#2f3136] border border-[#202225] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-all"
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => router.push("/auth/forgot-password")}
                    className="text-sm text-[#00d4aa] hover:text-[#00b894] font-medium transition-colors"
                  >
                    Lupa password?
                  </button>
                </div>
                <PasswordInput
                  value={password}
                  onChange={setPassword}
                  placeholder="Masukkan password"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Masuk...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Masuk
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : step === "input" ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <LoginMethodTabs
              activeTab={method}
              setActiveTab={setMethod}
            />

            {method === "phone" && (
              <div className="space-y-4">
                <PhoneNumberInput
                  value={phoneNumber}
                  onChange={setPhoneNumber}
                  countryCode={countryCode}
                  onCountryCodeChange={setCountryCode}
                />
                {phoneNumber && !phoneValidation.isValid && (
                  <p className="text-xs text-red-400">
                    {phoneValidation.errorMessage}
                  </p>
                )}
                <TermsCheckbox
                  checked={agreedToTerms}
                  onChange={setAgreedToTerms}
                />
                <button
                  onClick={handleSendPhoneOTP}
                  disabled={isLoading || !phoneValidation.isValid || !agreedToTerms}
                  className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Phone className="w-5 h-5" />
                      Kirim Kode OTP
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={switchToPasswordMode}
                    className="text-sm text-[#00d4aa] hover:text-[#00b894] font-medium transition-colors"
                  >
                    Masuk dengan password
                  </button>
                </div>
              </div>
            )}

            {method === "email" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full px-4 py-3 bg-[#2f3136] border border-[#202225] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-all"
                    autoComplete="email"
                  />
                </div>
                <TermsCheckbox
                  checked={agreedToTerms}
                  onChange={setAgreedToTerms}
                />
                <button
                  onClick={handleSendEmailOTP}
                  disabled={isLoading || !email || !agreedToTerms}
                  className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Mail className="w-5 h-5" />
                      Kirim Kode OTP
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={switchToPasswordMode}
                    className="text-sm text-[#00d4aa] hover:text-[#00b894] font-medium transition-colors"
                  >
                    Masuk dengan password
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="verification"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <button
              type="button"
              onClick={() => {
                setStep("input");
                setOtpCode("");
              }}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>

            <div className="p-4 bg-[#2f3136] border border-[#202225] rounded-xl">
              <p className="text-sm text-gray-300 text-center mb-2">
                Masukkan kode 6 digit yang dikirim ke
              </p>
              <p className="text-sm font-semibold text-white text-center truncate">
                {method === "phone" ? fullPhoneNumber : email}
              </p>
              {countdown > 0 && (
                <p className="text-xs text-gray-400 text-center mt-2">
                  Kirim ulang dalam <span className="text-white font-mono font-semibold">{countdown}s</span>
                </p>
              )}
            </div>

            <div className="flex justify-center py-4">
              <VerificationCodeInput
                value={otpCode}
                onChange={setOtpCode}
              />
            </div>

            <button
              onClick={handleVerifyOTP}
              disabled={isLoading || otpCode.length !== OTP_LENGTH}
              className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                "Verifikasi & Masuk"
              )}
            </button>

            <button
              type="button"
              onClick={handleResendOTP}
              disabled={isLoading || countdown > 0}
              className="w-full text-sm text-[#00d4aa] hover:text-[#00b894] disabled:text-gray-600 font-medium transition-colors"
            >
              {countdown > 0 ? `Kirim ulang dalam ${countdown}s` : "Kirim ulang kode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}