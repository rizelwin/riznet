"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import { usePhoneNumberValidation } from "@/lib/hooks/usePhoneNumberValidation";
import { normalizeToInternational } from "@/lib/utils/phoneFormatter";
import { Loader2, QrCode, Phone, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import PhoneNumberInput from "./PhoneNumberInput";
import VerificationCodeInput from "./VerificationCodeInput";
import PasswordInput from "./PasswordInput";
import SocialButtons from "./SocialButtons";
import TermsCheckbox from "./TermsCheckbox";
import AuthToggle from "./AuthToggle";
import { PhoneMockup } from "./PhoneMockup";
import { LoginView } from "../LoginClient";

interface RizNetLoginWrapperProps {
  view: LoginView;
  setView: (view: LoginView) => void;
}

export type AuthMethod = "phone" | "password" | "email" | "qrcode";
export type AuthStep = "input" | "verification";

export default function RizNetLoginWrapper({
  view,
  setView,
}: RizNetLoginWrapperProps) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [authMethod, setAuthMethod] = useState<AuthMethod>("phone");
  const [authStep, setAuthStep] = useState<AuthStep>("input");
  const [showForm, setShowForm] = useState(false);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+62");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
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
    setAuthStep("input");
    setError("");
    setSuccessMessage("");
    setOtpCode("");
    setPassword("");
  }, [authMethod]);

  useEffect(() => {
    setError("");
  }, [phoneNumber, email, otpCode]);

  useEffect(() => {
    if (view === "qrcode" || authMethod === "qrcode") {
      const qrData = encodeURIComponent(
        `${window.location.origin}/login?method=qr&ts=${Date.now()}`
      );
      setQrCodeUrl(
        `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=18181b&color=ffffff`
      );
    }
  }, [view, authMethod]);

  const handleSendPhoneOTP = async () => {
    if (!phoneValidation.isValid) {
      toast.error("Invalid Phone Number", {
        description: phoneValidation.errorMessage || "Please enter a valid phone number",
      });
      return;
    }

    if (!agreedToTerms) {
      toast.error("Terms Required", {
        description: "Please agree to the Terms of Service and Privacy Policy",
      });
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/login/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: fullPhoneNumber }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send OTP");
      }

      setAuthStep("verification");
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

    if (!agreedToTerms) {
      toast.error("Terms Required", {
        description: "Please agree to the Terms of Service and Privacy Policy",
      });
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/login/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send OTP");
      }

      setAuthStep("verification");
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
    setError("");

    try {
      const response = await fetch("/login/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: fullPhoneNumber, token: otpCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid verification code");
      }

      toast.success("Login Successful!", {
        description: "Welcome back!",
      });
      setTimeout(() => router.push("/dashboard"), 1000);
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
    setError("");

    try {
      const response = await fetch("/login/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: otpCode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid verification code");
      }

      toast.success("Login Successful!", {
        description: "Welcome back!",
      });
      setTimeout(() => router.push("/dashboard"), 1000);
    } catch (err: any) {
      toast.error("Verification Failed", {
        description: err.message || "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const hasEmail = email && email.includes("@");
    const hasPhone = phoneNumber && phoneValidation.isValid;

    if (!hasEmail && !hasPhone) {
      toast.error("Missing Fields", {
        description: "Please enter your email or phone number",
      });
      return;
    }

    if (!password) {
      toast.error("Missing Fields", {
        description: "Please enter your password",
      });
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const endpoint = hasPhone ? "/login/api/phone-auth" : "/login/api/login";
      const payload = hasPhone
        ? { phone: fullPhoneNumber, password }
        : { email, password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      toast.success("Login Successful!", {
        description: "Welcome back!",
      });
      setTimeout(() => router.push("/dashboard"), 1000);
    } catch (err: any) {
      toast.error("Login Failed", {
        description: err.message || "Please check your credentials",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMethodSelect = (method: AuthMethod) => {
    if (method === "qrcode") {
      setView("qrcode");
    } else {
      setAuthMethod(method);
      setShowForm(true);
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

  if (view === "qrcode" || authMethod === "qrcode") {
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
              onClick={() => {
                setView("form");
                setAuthMethod("phone");
                setShowForm(false);
              }}
              className="Riznet-close-btn"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z"/>
              </svg>
            </button>

            <div className="Riznet-modal-header">
              <h2 className="Riznet-modal-title">Scan to Log in</h2>
            </div>

            <div className="qr-code-view">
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
              <p className="qr-instruction">Use the Riz.Net mobile app</p>
              <div className="qr-instructions-list">
                <h3>How to log in:</h3>
                <ol>
                  <li>
                    <span className="step-number">1</span>
                    <span>Open the Riz.Net app on your phone</span>
                  </li>
                  <li>
                    <span className="step-number">2</span>
                    <span>Tap the QR scanner icon</span>
                  </li>
                  <li>
                    <span className="step-number">3</span>
                    <span>Point your camera at the QR code</span>
                  </li>
                </ol>
              </div>
              <button
                onClick={() => {
                  const qrData = encodeURIComponent(
                    `${window.location.origin}/login?method=qr&ts=${Date.now()}`
                  );
                  setQrCodeUrl(
                    `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}&bgcolor=18181b&color=ffffff`
                  );
                  toast.info("QR code refreshed");
                }}
                className="back-to-methods"
              >
                Refresh QR code
              </button>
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
                {authMethod === "phone" && "Phone Login"}
                {authMethod === "email" && "Email Login"}
                {authMethod === "password" && "Password Login"}
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {authStep === "input" ? (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="Riznet-form"
                >
                  {authMethod === "phone" && (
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

                      <button
                        onClick={handleSendPhoneOTP}
                        disabled={isLoading || !phoneValidation.isValid || !agreedToTerms}
                        className="Riznet-btn-primary"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin"/>
                            Sending...
                          </>
                        ) : (
                          "Send Code"
                        )}
                      </button>

                      <TermsCheckbox
                        checked={agreedToTerms}
                        onChange={setAgreedToTerms}
                  />
                    </>
                  )}

                  {authMethod === "email" && (
                    <>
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

                      <button
                        onClick={handleSendEmailOTP}
                        disabled={isLoading || !email || !agreedToTerms}
                        className="Riznet-btn-primary"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin"/>
                            Sending...
                          </>
                        ) : (
                          "Send Code"
                        )}
                      </button>

                      <TermsCheckbox
                        checked={agreedToTerms}
                        onChange={setAgreedToTerms}
                  />
                    </>
                  )}

                  {authMethod === "password" && (
                    <form onSubmit={handlePasswordLogin} className="Riznet-form-content">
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

                      <div className="Riznet-input-group">
                        <label className="Riznet-input-label">Password</label>
                        <PasswordInput
                          value={password}
                          onChange={setPassword}
                          placeholder="Enter your password"
                          showStrength={false}
                    />
                      </div>

                      <button
                        type="button"
                        onClick={() => router.push("/login/forgot-password")}
                        className="Riznet-forgot-link"
                      >
                        Forgot password?
                      </button>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="Riznet-btn-primary"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin"/>
                            Logging in...
                          </>
                        ) : (
                          "Log In"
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
                      {authMethod === "phone"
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
                    onClick={authMethod === "phone" ? handleVerifyPhoneOTP : handleVerifyEmailOTP}
                    disabled={isLoading || otpCode.length !== 6}
                    className="Riznet-btn-primary"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin"/>
                        Verifying...
                      </>
                    ) : (
                      "Verify & Login"
                    )}
                  </button>

                  <button
                    onClick={() => setAuthStep("input")}
                    className="Riznet-btn-secondary"
                    disabled={isLoading}
                  >
                    ← Change {authMethod === "phone" ? "Number" : "Email"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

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
            <div className="methods-list">
              {/* Use QR Code */}
              <button
                onClick={() => handleMethodSelect("qrcode")}
                disabled={isLoading}
                className="Riznet-method-button primary"
              >
                <QrCode className="w-5 h-5"/>
                <span>Use QR code</span>
                <span className="last-used-badge">Last used</span>
              </button>

              <button
                onClick={() => handleMethodSelect("phone")}
                disabled={isLoading}
                className="Riznet-method-button"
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