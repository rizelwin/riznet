'use client';

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Mail, Phone, User } from "lucide-react";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import PhoneNumberInput from "./PhoneNumberInput";
import { PasswordInput } from "./PasswordInput";
import VerificationCodeInput from "./VerificationCodeInput";
import TermsCheckbox from "./TermsCheckbox";
import { SocialAuth } from "./SocialAuth";
import LoginMethodTabs, { type LoginMethod } from "./LoginMethodTabs";
import { usePhoneNumberValidation } from "@/lib/hooks/usePhoneNumberValidation";
import { normalizeToInternational } from "@/lib/utils/phoneFormatter";
import { sanitizeErrorMessage } from "@/lib/utils/errors";

type SignupStep = "input" | "verification";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function SignupForm() {
  const router = useRouter();
  const supabase = createClient();
  
  const mountedRef = useRef(true);
  const redirectTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isVerifyingRef = useRef(false);

  const [showForm, setShowForm] = useState(false);
  const [method, setMethod] = useState<LoginMethod>("email");
  const [step, setStep] = useState<SignupStep>("input");

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isResending, setIsResending] = useState(false);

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
    if (step === "input") {
      setCountdown(0);
      isVerifyingRef.current = false;
    }
  }, [step]);

  useEffect(() => {
    if (otpCode.length === OTP_LENGTH && step === "verification" && !isLoading && !isVerifyingRef.current && method === "phone") {
      handleVerifyPhoneOTP();
    }
  }, [otpCode, step, isLoading, method]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const handleVerifyPhoneOTP = async () => {
    if (isVerifyingRef.current) return;
    if (otpCode.length !== OTP_LENGTH) return;

    isVerifyingRef.current = true;
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: fullPhoneNumber,
        token: otpCode,
        type: "sms",
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error('No user data after OTP verification');
      }

      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: data.user.id,
          email: data.user.email || '',
          full_name: fullName,
          phone: fullPhoneNumber,
          role: 'USER',
          is_active: true,
          email_verified: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'id'
        });

      if (profileError) {
        console.error('[SignupForm] Profile creation error:', profileError);
      }

      toast.success("Pendaftaran berhasil!", { description: "Selamat datang di RizNet" });

      redirectTimerRef.current = setTimeout(() => {
        if (mountedRef.current) {
          router.replace("/dashboard");
        }
      }, 1000);
    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Verifikasi gagal");
      toast.error("Verifikasi gagal", { description: errorMessage });
      if (mountedRef.current) setOtpCode("");
      isVerifyingRef.current = false;
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName || !email || !password) {
      toast.error("Semua field wajib diisi");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Password tidak cocok");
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
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          }
        }
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error("Failed to create account");
      }

      if (data.session) {
        try {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            email: data.user.email,
            full_name: fullName,
            phone: fullPhoneNumber || null,
            role: 'USER',
            is_active: true,
            email_verified: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }, { onConflict: 'id' });
        } catch (profileError) {
          console.error('[SignupForm] Profile creation error:', profileError);
        }
        toast.success("Pendaftaran berhasil!", { description: "Selamat datang di RizNet" });
        redirectTimerRef.current = setTimeout(() => {
          if (mountedRef.current) {
            router.replace("/dashboard");
          }
        }, 1000);
      } else {
        toast.success("Cek email Anda untuk verifikasi!");
        setShowForm(false);
      }

    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Pendaftaran gagal");
      toast.error("Pendaftaran gagal", { description: errorMessage });
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  };

  const handlePhoneSignup = async () => {
    if (!fullName) {
      toast.error("Nama wajib diisi");
      return;
    }
    if (!phoneValidation.isValid) {
      toast.error("Nomor telepon tidak valid", { description: phoneValidation.errorMessage });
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
        options: { channel: "sms", shouldCreateUser: true, data: { full_name: fullName } },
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

  const handleResendOTP = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    await handlePhoneSignup();
    setIsResending(false);
  };

  const handleBack = () => {
    setShowForm(false);
    setStep("input");
    setOtpCode("");
    setPassword("");
    setConfirmPassword("");
  };

  if (!showForm) {
    return (
      <div className="w-full space-y-3">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Sign up for RizNet
        </h2>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowForm(true)}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#2f3136] hover:bg-[#36393f] border border-[#202225] rounded-2xl transition-all duration-200 group"
        >
          <User className="w-5 h-5 text-gray-400 group-hover:text-white" />
          <span className="text-gray-200 font-medium">Use phone or email</span>
        </motion.button>

        <SocialAuth />

        <div className="text-center pt-4 border-t border-[#2f3136] mt-4">
          <span className="text-sm text-gray-400">Already have an account? </span>
          <button
            onClick={() => router.push("/auth?mode=login")}
            className="text-sm text-[#00d4aa] hover:text-[#00b894] font-semibold transition-colors"
          >
            Log in
          </button>
        </div>
      </div>
    );
  }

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
          {step === "verification" ? "Verifikasi Nomor" : "Buat Akun Baru"}
        </h2>
        <p className="text-sm text-gray-400">
          {step === "verification"
            ? `Kode terkirim ke ${fullPhoneNumber}`
            : "Daftar untuk akses semua fitur Riz.Net"}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {step === "input" ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <LoginMethodTabs activeTab={method} setActiveTab={setMethod} />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Admin Riz.Net"
                  className="w-full pl-11 pr-4 py-3 bg-[#2f3136] border border-[#202225] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-all"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {method === "email" && (
              <form onSubmit={handleEmailSignup} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@gmail.com"
                      className="w-full pl-11 pr-4 py-3 bg-[#2f3136] border border-[#202225] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-all"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <PasswordInput
                    value={password}
                    onChange={setPassword}
                    placeholder="Minimal 8 karakter"
                    showStrength={true}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Konfirmasi Password
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi password"
                      className="w-full pl-11 pr-4 py-3 bg-[#2f3136] border border-[#202225] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-all"
                      autoComplete="new-password"
                      required
                    />
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <p className="text-xs text-red-400 mt-1">Password tidak cocok</p>
                  )}
                </div>

                <TermsCheckbox
                  checked={agreedToTerms}
                  onChange={setAgreedToTerms}
                />

                <button
                  type="submit"
                  disabled={
                    isLoading ||
                    !agreedToTerms ||
                    !fullName ||
                    !email ||
                    !password ||
                    password !== confirmPassword
                  }
                  className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Mendaftar...
                    </>
                  ) : (
                    <>
                      <User className="w-5 h-5" />
                      Daftar Sekarang
                    </>
                  )}
                </button>
              </form>
            )}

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
                {!phoneNumber && (
                  <p className="text-xs text-gray-500">
                    Format: 81234567890 (tanpa + atau 0 di depan)
                  </p>
                )}
                <TermsCheckbox
                  checked={agreedToTerms}
                  onChange={setAgreedToTerms}
                />
                <button
                  onClick={handlePhoneSignup}
                  disabled={
                    isLoading ||
                    !phoneValidation.isValid ||
                    !agreedToTerms ||
                    !fullName
                  }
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
                {fullPhoneNumber}
              </p>
              {countdown > 0 && (
                <p className="text-xs text-gray-400 text-center mt-2">
                  Kirim ulang dalam{" "}
                  <span className="text-white font-mono font-semibold">
                    {countdown}s
                  </span>
                </p>
              )}
            </div>

            <div className="flex justify-center py-4">
              <VerificationCodeInput
                value={otpCode}
                onChange={setOtpCode}
                length={OTP_LENGTH}
              />
            </div>

            <button
              onClick={handleVerifyPhoneOTP}
              disabled={isLoading || otpCode.length !== OTP_LENGTH}
              className="w-full py-3 px-4 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                "Verifikasi & Daftar"
              )}
            </button>

            <button
              onClick={handleResendOTP}
              disabled={isLoading || isResending || countdown > 0}
              className="w-full text-sm text-[#00d4aa] hover:text-[#00b894] disabled:text-gray-600 font-medium transition-colors flex items-center justify-center gap-2"
            >
              {isResending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Mengirim ulang...
                </>
              ) : countdown > 0 ? (
                `Kirim ulang dalam ${countdown}s`
              ) : (
                "Kirim ulang kode"
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}