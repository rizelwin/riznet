'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X, ChevronDown, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { createClient } from "@/lib/supabase/client";
import CountryCodeSelector from "./CountryCodeSelector";
import { sanitizeErrorMessage } from "@/lib/utils/errors";

const MAX_OTP_ATTEMPTS = 5;
const OTP_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_SECONDS = 60;
const MAX_RESEND_ATTEMPTS = 3;
const OTP_LENGTH = 6;

const months = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" }
];

const days = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => String(currentYear - i));

class OtpRateLimiter {
  private attempts: number[] = [];
  private resendAttempts: number = 0;
  private lastResendTime: number = 0;

  canAttempt(): { allowed: boolean; reason?: string } {
    const now = Date.now();
    
    this.attempts = this.attempts.filter(
      time => now - time < OTP_ATTEMPT_WINDOW_MS
    );

    if (this.attempts.length >= MAX_OTP_ATTEMPTS) {
      const oldestAttempt = this.attempts[0];
      const waitTime = Math.ceil((OTP_ATTEMPT_WINDOW_MS - (now - oldestAttempt)) / 1000);
      return {
        allowed: false,
        reason: `Too many attempts. Wait ${waitTime} seconds.`,
      };
    }

    return { allowed: true };
  }

  recordAttempt(): void {
    this.attempts.push(Date.now());
  }

  canResend(): { allowed: boolean; reason?: string } {
    const now = Date.now();
    
    if (this.resendAttempts >= MAX_RESEND_ATTEMPTS) {
      return {
        allowed: false,
        reason: 'Maximum resend attempts reached. Please try again later.',
      };
    }

    const timeSinceLastResend = now - this.lastResendTime;
    if (timeSinceLastResend < RESEND_COOLDOWN_SECONDS * 1000) {
      const waitTime = Math.ceil((RESEND_COOLDOWN_SECONDS * 1000 - timeSinceLastResend) / 1000);
      return {
        allowed: false,
        reason: `Please wait ${waitTime} seconds before resending.`,
      };
    }

    return { allowed: true };
  }

  recordResend(): void {
    this.resendAttempts++;
    this.lastResendTime = Date.now();
  }

  reset(): void {
    this.attempts = [];
    this.resendAttempts = 0;
    this.lastResendTime = 0;
  }
}

function validatePhoneNumber(phone: string, countryCode: string): { valid: boolean; formatted: string; error?: string } {
  const cleaned = phone.replace(/\D/g, '');
  
  if (!cleaned) {
    return { valid: false, formatted: '', error: 'Phone number is required' };
  }
  
  if (cleaned.length < 8 || cleaned.length > 15) {
    return { valid: false, formatted: '', error: 'Phone number must be 8-15 digits' };
  }
  
  const formatted = `${countryCode}${cleaned}`;
  return { valid: true, formatted };
}

export default function AuthForm() {
  const router = useRouter();
  const supabase = createClient();

  const rateLimiterRef = useRef(new OtpRateLimiter());

  const [birthMonth, setBirthMonth] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [gdprConsent, setGdprConsent] = useState(false);
  
  const isVerifyingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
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
    if (phoneNumber) {
      const validation = validatePhoneNumber(phoneNumber, countryCode);
      setPhoneError(validation.valid ? null : (validation.error || null));
    } else {
      setPhoneError(null);
    }
  }, [phoneNumber, countryCode]);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        toast.info("You are already logged in!");
        router.replace("/dashboard");
      }
    };
    checkUser();
  }, [router, supabase]);

  const getFormattedPhone = useCallback((): string => {
    const validation = validatePhoneNumber(phoneNumber, countryCode);
    return validation.formatted;
  }, [phoneNumber, countryCode]);

  const handleSendCode = async () => {
    const rateCheck = rateLimiterRef.current.canResend();
    if (!rateCheck.allowed) {
      toast.error("Too many requests", {
        description: rateCheck.reason,
      });
      return;
    }

    const validation = validatePhoneNumber(phoneNumber, countryCode);
    if (!validation.valid) {
      toast.error("Invalid phone number", {
        description: validation.error,
      });
      return;
    }

    const formattedPhone = validation.formatted;

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: formattedPhone,
        options: {
          channel: "sms",
          shouldCreateUser: true,
        },
      });

      if (error) {
        throw error;
      }

      rateLimiterRef.current.recordResend();

      if (mountedRef.current) {
        setCodeSent(true);
        setCountdown(RESEND_COOLDOWN_SECONDS);
        isVerifyingRef.current = false;
      }

      toast.success("Code sent!", {
        description: `Verification code sent to ${formattedPhone}`,
      });
    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Failed to send code");
      
      toast.error("Failed to send code", {
        description: errorMessage,
      });
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  const handleVerifyAndSignup = async () => {
    if (isVerifyingRef.current) return;

    const rateCheck = rateLimiterRef.current.canAttempt();
    if (!rateCheck.allowed) {
      toast.error("Too many attempts", {
        description: rateCheck.reason,
      });
      return;
    }

    if (!termsAccepted) {
      toast.error("Please accept the Terms of Service");
      return;
    }

    if (!gdprConsent) {
      toast.error("Please accept the Privacy Policy");
      return;
    }
    
    if (!verificationCode || verificationCode.length !== OTP_LENGTH) {
      toast.error("Please enter the 6-digit code");
      return;
    }

    if (!birthMonth || !birthDay || !birthYear) {
      toast.error("Please enter your birthday");
      return;
    }

    const birthDate = new Date(`${birthYear}-${birthMonth}-${birthDay}`);
    const age = Math.floor((Date.now() - birthDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
    if (age < 13) {
      toast.error("Age restriction", {
        description: "You must be at least 13 years old to create an account.",
      });
      return;
    }

    isVerifyingRef.current = true;
    setLoading(true);
    
    const formattedPhone = getFormattedPhone();
    
    try {
      rateLimiterRef.current.recordAttempt();
      
      const { data: verifyData, error: verifyError } = await supabase.auth.verifyOtp({
        phone: formattedPhone,
        token: verificationCode,
        type: "sms",
      });

      if (verifyError) {
        throw verifyError;
      }

      if (!verifyData.user) {
        throw new Error('No user data after OTP verification');
      }

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id, email, role, full_name')
        .eq('id', verifyData.user.id)
        .maybeSingle();

      if (existingProfile) {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            phone: formattedPhone,
            birth_date: `${birthYear}-${birthMonth}-${birthDay}`,
            gdpr_consent_at: new Date().toISOString(),
            terms_accepted_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq('id', verifyData.user.id);

        if (updateError) throw updateError;
      } else {
        const { error: createError } = await supabase
          .from('profiles')
          .insert({
            id: verifyData.user.id,
            email: verifyData.user.email,
            phone: formattedPhone,
            birth_date: `${birthYear}-${birthMonth}-${birthDay}`,
            full_name: verifyData.user.email?.split('@')[0] || 'User',
            role: 'USER',
            is_active: true,
            email_verified: true,
            gdpr_consent_at: new Date().toISOString(),
            terms_accepted_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });

        if (createError) throw createError;
      }

      toast.success("Account created!", {
        description: "Welcome to RizNet",
      });

      setTimeout(() => {
        if (mountedRef.current) {
          router.refresh();
          router.push("/dashboard");
        }
      }, 1000);
    } catch (err: any) {
      const errorMessage = sanitizeErrorMessage(err.message || "Verification failed");
      
      toast.error("Verification failed", {
        description: errorMessage,
      });
      
      if (mountedRef.current) {
        setVerificationCode("");
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
      isVerifyingRef.current = false;
    }
  };

  const switchToEmail = () => {
    router.push("/auth?mode=signup");
  };

  const isPhoneValid = validatePhoneNumber(phoneNumber, countryCode).valid;
  const canSendCode = isPhoneValid && countdown === 0 && !loading && termsAccepted && gdprConsent;
  const canVerify = codeSent && verificationCode.length === OTP_LENGTH && birthMonth && birthDay && birthYear && !loading && termsAccepted && gdprConsent;

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa]"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-2xl font-bold text-white">Sign up</h1>
        <button 
          onClick={() => router.push("/")}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa]"
          aria-label="Close"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="mb-6">
        <h2 className="text-base font-semibold text-gray-300 mb-3">When's your birthday?</h2>
        <div className="grid grid-cols-3 gap-2">
          <div className="relative">
            <select
              value={birthMonth}
              onChange={(e) => setBirthMonth(e.target.value)}
              className="w-full px-3 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white appearance-none cursor-pointer hover:bg-[#36393f] transition-colors focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa]"
              aria-label="Birth month"
            >
              <option value="" disabled>Month</option>
              {months.map((month) => (
                <option key={month.value} value={month.value}>{month.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={birthDay}
              onChange={(e) => setBirthDay(e.target.value)}
              className="w-full px-3 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white appearance-none cursor-pointer hover:bg-[#36393f] transition-colors focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa]"
              aria-label="Birth day"
            >
              <option value="" disabled>Day</option>
              {days.map((day) => (
                <option key={day} value={day}>{parseInt(day)}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={birthYear}
              onChange={(e) => setBirthYear(e.target.value)}
              className="w-full px-3 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white appearance-none cursor-pointer hover:bg-[#36393f] transition-colors focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa]"
              aria-label="Birth year"
            >
              <option value="" disabled>Year</option>
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">Your birthday won't be shown publicly.</p>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-white">Phone</h2>
          <button 
            onClick={switchToEmail}
            className="text-sm font-semibold text-[#00d4aa] hover:text-[#00b894] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa] rounded px-2 py-1"
          >
            Sign up with email
          </button>
        </div>

        <div className="flex gap-2 mb-3">
          <CountryCodeSelector
            value={countryCode}
            onChange={setCountryCode}
          />
          <div className="flex-1 relative">
            <input
              type="tel"
              placeholder="Phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className={`w-full px-4 py-3 bg-[#2f3136] border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors ${
                phoneError ? 'border-red-500 focus:border-red-500' : 'border-[#202225] focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa]'
              }`}
              aria-label="Phone number"
              aria-invalid={!!phoneError}
              aria-describedby={phoneError ? "phone-error" : undefined}
            />
            {phoneError && (
              <p id="phone-error" className="text-xs text-red-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {phoneError}
              </p>
            )}
          </div>
        </div>

        <AnimatePresence>
          {codeSent && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mb-3"
            >
              <label className="text-sm text-gray-400 mb-2 block">
                Enter the 6-digit code sent to your phone
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="123456"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, OTP_LENGTH))}
                maxLength={OTP_LENGTH}
                autoFocus
                className="w-full px-4 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white text-center text-xl tracking-[0.5em] placeholder-gray-500 focus:outline-none focus:border-[#00d4aa] focus:ring-1 focus:ring-[#00d4aa] transition-colors"
                aria-label="Verification code"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-2">
          <button
            onClick={handleSendCode}
            disabled={!canSendCode}
            className="flex-1 px-4 py-3 bg-[#2f3136] hover:bg-[#36393f] border border-[#202225] rounded-lg text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa] flex items-center justify-center gap-2"
          >
            {loading && !codeSent ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : countdown > 0 ? (
              `Resend in ${countdown}s`
            ) : codeSent ? (
              "Resend code"
            ) : (
              "Send code"
            )}
          </button>
        </div>
      </div>

      <div className="mb-4 space-y-3">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-gray-600 bg-[#2f3136] text-[#00d4aa] focus:ring-[#00d4aa] focus:ring-2"
          />
          <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
            I agree to the{" "}
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#00d4aa] hover:underline">
              Terms of Service
            </a>
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={gdprConsent}
            onChange={(e) => setGdprConsent(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-gray-600 bg-[#2f3136] text-[#00d4aa] focus:ring-[#00d4aa] focus:ring-2"
          />
          <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
            I agree to the{" "}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#00d4aa] hover:underline">
              Privacy Policy
            </a>{" "}
            and consent to data processing per GDPR.
          </span>
        </label>
      </div>

      <button
        onClick={handleVerifyAndSignup}
        disabled={!canVerify}
        className="w-full mt-4 px-4 py-3 bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 rounded-lg text-white font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#00d4aa] focus:ring-offset-2 focus:ring-offset-[#1a1a1a] flex items-center justify-center gap-2"
      >
        {loading && codeSent ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Creating account...
          </>
        ) : (
          "Create Account"
        )}
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        By signing up, you agree to our{" "}
        <a href="/terms" className="underline hover:text-gray-300">Terms of Service</a>
        {" "}and{" "}
        <a href="/privacy" className="underline hover:text-gray-300">Privacy Policy</a>
      </p>
    </div>
  );
}