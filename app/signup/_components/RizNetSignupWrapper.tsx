"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePhoneNumberValidation } from "@/lib/hooks/usePhoneNumberValidation";
import { normalizeToInternational } from "@/lib/utils/phoneFormatter";
import { Loader2, Phone, User } from "lucide-react";
import { toast } from "sonner";
import PhoneNumberInput from "@/app/login/_components/PhoneNumberInput";
import VerificationCodeInput from "@/app/login/_components/VerificationCodeInput";
import PasswordInput from "@/app/login/_components/PasswordInput";
import SocialButtons from "@/app/login/_components/SocialButtons";
import TermsCheckbox from "@/app/login/_components/TermsCheckbox";
import { PhoneMockup } from "@/app/login/_components/PhoneMockup";

export type SignupMethod = "phone" | "email" | "password";
export type SignupStep = "input" | "verification";

export default function RizNetSignupWrapper() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [signupMethod, setSignupMethod] = useState<SignupMethod>("phone");
  const [signupStep, setSignupStep] = useState<SignupStep>("input");
  const [showForm, setShowForm] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const phoneValidation = usePhoneNumberValidation(phoneNumber, countryCode);

  const fullPhoneNumber = useMemo(
    () => normalizeToInternational(phoneNumber, countryCode),
    [phoneNumber, countryCode]
  );

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);


  useEffect(() => {
    if (!authLoading && user) {
      router.push("/dashboard");
    }
  }, [user, authLoading, router]);


  useEffect(() => {
    setSignupStep("input");
    setOtpCode("");
    setPassword("");
    setConfirmPassword("");
  }, [signupMethod]);


  const validatePassword = (): boolean => {
    if (!password) {
      toast.error("Password Required", {
        description: "Please enter a password",
      });
      return false;
    }

    if (password.length < 8) {
      toast.error("Password Too Short", {
        description: "Password must be at least 8 characters",
      });
      return false;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords Don't Match", {
        description: "Please make sure your passwords match",
      });
      return false;
    }

    return true;
  };

  const validateFullName = (): boolean => {
    if (!fullName.trim()) {
      toast.error("Name Required", {
        description: "Please enter your full name",
      });
      return false;
    }

    if (fullName.trim().length < 2) {
      toast.error("Name Too Short", {
        description: "Name must be at least 2 characters",
      });
      return false;
    }

    return true;
  };

 

  const handleMethodSelect = (method: SignupMethod) => {
    setSignupMethod(method);
    setShowForm(true);
  };

  const handleSendPhoneOTP = async () => {
    if (!validateFullName()) return;
    if (!phoneValidation.isValid) {
      toast.error("Invalid Phone Number", {
        description: phoneValidation.errorMessage || "Please enter a valid phone number",
      });
      return;
    }
    if (!validatePassword()) return;
    if (!agreedToTerms) {
      toast.error("Terms Required", {
        description: "Please agree to the Terms of Service and Privacy Policy",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/signup/api/send-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: fullPhoneNumber,
          fullName: fullName.trim(),
          password,
          type: "phone",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send verification code");
      }

      setSignupStep("verification");
      toast.success("Verification Code Sent", {
        description: `Code sent to ${fullPhoneNumber}`,
      });
    } catch (err: any) {
      toast.error("Failed to Send Code", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendEmailOTP = async () => {
    if (!validateFullName()) return;

    if (!email) {
      toast.error("Email Required", {
        description: "Please enter your email address",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid Email", {
        description: "Please enter a valid email address",
      });
      return;
    }

    if (!validatePassword()) return;
    if (!agreedToTerms) {
      toast.error("Terms Required", {
        description: "Please agree to the Terms of Service and Privacy Policy",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/signup/api/send-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          fullName: fullName.trim(),
          password,
          type: "email",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send verification code");
      }

      setSignupStep("verification");
      toast.success("Verification Code Sent", {
        description: `Code sent to ${email}`,
      });
    } catch (err: any) {
      toast.error("Failed to Send Code", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyPhoneOTP = async () => {
    if (!otpCode || otpCode.length !== 6) {
      toast.error("Invalid Code", {
        description: "Please enter the complete 6-digit verification code",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/signup/api/verify-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: fullPhoneNumber,
          token: otpCode,
          fullName: fullName.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid verification code");
      }

      toast.success("Account Created!", {
        description: "Welcome to Riz.Net!",
      });
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (err: any) {
      toast.error("Verification Failed", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyEmailOTP = async () => {
    if (!otpCode || otpCode.length !== 6) {
      toast.error("Invalid Code", {
        description: "Please enter the complete 6-digit verification code",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/signup/api/verify-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          token: otpCode,
          fullName: fullName.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid verification code");
      }

      toast.success("Account Created!", {
        description: "Welcome to Riz.Net!",
      });
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (err: any) {
      toast.error("Verification Failed", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateFullName()) return;

    const hasEmail = email && email.includes("@");
    const hasPhone = phoneNumber && phoneValidation.isValid;

    if (!hasEmail && !hasPhone) {
      toast.error("Contact Required", {
        description: "Please enter your email or phone number",
      });
      return;
    }

    if (!validatePassword()) return;
    if (!agreedToTerms) {
      toast.error("Terms Required", {
        description: "Please agree to the Terms of Service and Privacy Policy",
      });
      return;
    }

    setIsLoading(true);

    try {
      const payload = hasPhone
        ? {
            phone: fullPhoneNumber,
            email: null,
            fullName: fullName.trim(),
            password,
          }
        : {
            email,
            phone: null,
            fullName: fullName.trim(),
            password,
          };

      const response = await fetch("/signup/api/verify-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Signup failed");
      }

      toast.success("Account Created!", {
        description: "Welcome to Riz.Net!",
      });
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (err: any) {
      toast.error("Signup Failed", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };



  if (authLoading) {
    return (
      <div className="Riznet-login-wrapper">
        <div className="Riznet-bg-blur"/>
        <div className="Riznet-main-container">
          <div className="Riznet-modal">
            <div className="Riznet-loading">
              <Loader2 className="w-8 h-8 animate-spin text-white"/>
            </div>
          </div>
        </div>
      </div>
    );
  }



  if (showForm) {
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
              onClick={() => setShowForm(false)}
              className="Riznet-close-btn"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z"/>
              </svg>
            </button>

            <div className="Riznet-modal-header">
              <h2 className="Riznet-modal-title">
                {signupMethod === "phone" && "Phone Sign Up"}
                {signupMethod === "email" && "Email Sign Up"}
                {signupMethod === "password" && "Password Sign Up"}
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {signupStep === "input" ? (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="Riznet-form"
                >
                  {/* Full Name Input */}
                  <div className="Riznet-input-group">
                    <label className="Riznet-input-label">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500"/>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="Riznet-input-field pl-10"
                        autoComplete="name"
                        required
                  />
                    </div>
                  </div>

 
                  {signupMethod === "phone" && (
                    <>
                      <div className="Riznet-input-group">
                        <label className="Riznet-input-label">Phone Number</label>
                        <PhoneNumberInput
                          value={phoneNumber}
                          onChange={setPhoneNumber}
                          countryCode={countryCode}
                          onCountryCodeChange={setCountryCode}
                    />
                        {phoneNumber && !phoneValidation.isValid && (
                          <p className="Riznet-input-error">{phoneValidation.errorMessage}</p>
                        )}
                      </div>
                    </>
                  )}

                  {signupMethod === "email" && (
                    <div className="Riznet-input-group">
                      <label className="Riznet-input-label">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="Riznet-input-field"
                        autoComplete="email"
                        required
                  />
                    </div>
                  )}

                  {signupMethod === "password" && (
                    <div className="Riznet-input-group">
                      <label className="Riznet-input-label">Email or Phone</label>
                      <input
                        type="text"
                        value={email || (phoneNumber ? phoneValidation.formattedDisplay : "")}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val.includes("@")) {
                            setEmail(val);
                            setPhoneNumber("");
                          } else {
                            const digits = val.replace(/\D/g, "");
                            setPhoneNumber(digits);
                            setEmail("");
                          }
                        }}
                        placeholder="your@email.com or 812-3456-7890"
                        className="Riznet-input-field"
                        autoComplete="username"
                        required
                  />
                    </div>
                  )}


                  <div className="Riznet-input-group">
                    <label className="Riznet-input-label">Password</label>
                    <PasswordInput
                      value={password}
                      onChange={setPassword}
                      placeholder="Minimum 8 characters"
                      showStrength={true}
                />
                  </div>


                  <div className="Riznet-input-group">
                    <label className="Riznet-input-label">Confirm Password</label>
                    <PasswordInput
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      placeholder="Re-enter your password"
                      showStrength={false}
                />
                  </div>

 
                  <TermsCheckbox
                    checked={agreedToTerms}
                    onChange={setAgreedToTerms}
              />

 
                  {signupMethod === "phone" && (
                    <button
                      onClick={handleSendPhoneOTP}
                      disabled={
                        isLoading ||
                        !phoneValidation.isValid ||
                        !agreedToTerms ||
                        !fullName.trim() ||
                        !password ||
                        password !== confirmPassword
                      }
                      className="Riznet-btn-primary"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin"/>
                          Creating Account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  )}

                  {signupMethod === "email" && (
                    <button
                      onClick={handleSendEmailOTP}
                      disabled={
                        isLoading ||
                        !email ||
                        !agreedToTerms ||
                        !fullName.trim() ||
                        !password ||
                        password !== confirmPassword
                      }
                      className="Riznet-btn-primary"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin"/>
                          Creating Account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  )}

                  {signupMethod === "password" && (
                    <form onSubmit={handlePasswordSignup} className="Riznet-form-content">
                      <button
                        type="submit"
                        disabled={
                          isLoading ||
                          !agreedToTerms ||
                          !fullName.trim() ||
                          !password ||
                          password !== confirmPassword
                        }
                        className="Riznet-btn-primary"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin"/>
                            Creating Account...
                          </>
                        ) : (
                          "Create Account"
                        )}
                      </button>
                    </form>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="verification"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="Riznet-form"
                >
                  <div className="Riznet-verification-header">
                    <h3>Enter Verification Code</h3>
                    <p>
                      {signupMethod === "phone"
                        ? `Code sent to ${fullPhoneNumber}`
                        : `Code sent to ${email}`
                      }
                    </p>
                  </div>

                  <VerificationCodeInput
                    value={otpCode}
                    onChange={setOtpCode}
                    length={6}
              />

                  <button
                    onClick={signupMethod === "phone" ? handleVerifyPhoneOTP : handleVerifyEmailOTP}
                    disabled={isLoading || otpCode.length !== 6}
                    className="Riznet-btn-primary"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin"/>
                        Verifying...
                      </>
                    ) : (
                      "Verify & Create Account"
                    )}
                  </button>

                  <button
                    onClick={() => setSignupStep("input")}
                    className="Riznet-btn-secondary"
                    disabled={isLoading}
                  >
                    ← Change {signupMethod === "phone" ? "Number" : "Email"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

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
                Already have an account?{" "}
                <a href="/login" className="Riznet-link-highlight">
                  Log in
                </a>
              </p>
            </div>
          </motion.div>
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
            <h2 className="Riznet-modal-title">Sign up for Riz.Net</h2>
          </div>

          <div className="Riznet-login-methods">
            <div className="methods-list">
  
              <button
                onClick={() => handleMethodSelect("phone")}
                disabled={isLoading}
                className="Riznet-method-button primary"
              >
                <Phone className="w-5 h-5"/>
                <span>Use phone or email</span>
              </button>

   
              <SocialButtons/>
            </div>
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
              Already have an account?{" "}
              <a href="/login" className="Riznet-link-highlight">
                Log in
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}