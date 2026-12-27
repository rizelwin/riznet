"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { usePhoneNumberValidation } from "@/lib/hooks/usePhoneNumberValidation";
import { normalizeToInternational } from "@/lib/utils/phoneFormatter";
import SocialButtons from "./SocialAuth";
import TermsCheckbox from "./TermsCheckbox";
import PhoneNumberInput from "./PhoneNumberInput";

interface SignupModalProps {
  onClose: () => void;
}

export default function SignupModal({ onClose }: SignupModalProps) {
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();

  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [identifier, setIdentifier] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const phoneValidation = usePhoneNumberValidation(
    method === "phone" ? identifier : "",
    countryCode
  );

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSendOTP = async () => {
    if (!identifier) {
      toast.error(method === "phone" ? "Phone number is required" : "Email is required");
      return;
    }

    if (method === "phone") {
      if (!phoneValidation.isValid) {
        toast.error("Invalid phone number", {
          description: phoneValidation.errorMessage || "Please check the number",
        });
        return;
      }
    } else {
      if (!isEmailValid(identifier)) {
        toast.error("Invalid email format");
        return;
      }
    }

    if (!agreedToTerms) {
      toast.error("Please agree to the Terms of Service");
      return;
    }

    setIsLoading(true);
    try {
      if (method === "email") {
        const { error } = await supabase.auth.signInWithOtp({
          email: identifier,
          options: { shouldCreateUser: true },
        });
        if (error) throw error;
      } else {
        const fullPhoneNumber = normalizeToInternational(identifier, countryCode);
        const { error } = await supabase.auth.signInWithOtp({
          phone: fullPhoneNumber,
          options: { channel: "sms", shouldCreateUser: true },
        });
        if (error) throw error;
      }

      toast.success("Verification code sent", {
        description: `Check your ${method === "email" ? "email" : "phone"}`,
      });

      setCountdown(60);

      router.push(
        `/login/verify?${method}=${encodeURIComponent(
          method === "phone"
            ? normalizeToInternational(identifier, countryCode)
            : identifier
        )}`
      );
    } catch (err: any) {
      toast.error("Failed to send code", {
        description: err.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isDisabled =
    isLoading ||
    !identifier ||
    countdown > 0 ||
    !agreedToTerms ||
    (method === "phone" && !phoneValidation.isValid) ||
    (method === "email" && !isEmailValid(identifier));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-md bg-[#1e1f22] border border-[#2f3136] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-[#2f3136] bg-[#1e1f22]">
            <div className="flex-1" />
            <h2 className="text-lg font-bold text-white">Sign up</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[#2f3136] rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="p-6 space-y-5 overflow-y-auto">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMethod("phone");
                  setIdentifier("");
                }}
                className={`text-base font-semibold transition-colors ${
                  method === "phone" ? "text-white" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                Phone
              </button>
              <button
                type="button"
                onClick={() => {
                  setMethod("email");
                  setIdentifier("");
                }}
                className={`text-sm font-medium transition-colors ${
                  method === "email" ? "text-white" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                Use email
              </button>
            </div>

            {method === "phone" ? (
              <div className="space-y-2">
                <PhoneNumberInput
                  value={identifier}
                  onChange={setIdentifier}
                  countryCode={countryCode}
                  onCountryCodeChange={setCountryCode}
                  placeholder="Phone number"
                />
                {identifier && !phoneValidation.isValid && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400"
                  >
                    {phoneValidation.errorMessage}
                  </motion.p>
                )}
              </div>
            ) : (
              <div>
                <input
                  type="email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-4 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
                  autoComplete="email"
                />
                {identifier && !isEmailValid(identifier) && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-xs text-red-400"
                  >
                    Please enter a valid email address
                  </motion.p>
                )}
              </div>
            )}

            <TermsCheckbox
              checked={agreedToTerms}
              onChange={setAgreedToTerms}
            />

            <button
              onClick={handleSendOTP}
              disabled={isDisabled}
              className="w-full bg-[#00d4aa] hover:bg-[#00b894] disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : countdown > 0 ? (
                `Resend in ${countdown}s`
              ) : (
                "Next"
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#2f3136]"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-4 bg-[#1e1f22] text-gray-500">
                  or sign up with
                </span>
              </div>
            </div>

            <SocialButtons />

            <div className="text-center pt-2">
              <span className="text-sm text-gray-400">Already have an account? </span>
              <button
                onClick={() => {
                  onClose();
                  router.push("/login");
                }}
                className="text-sm text-[#00d4aa] hover:text-[#00b894] font-semibold transition-colors"
              >
                Log in
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}