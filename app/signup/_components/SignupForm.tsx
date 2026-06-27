"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export default function SignupForm() {
  const router = useRouter();
  const supabase = createClient();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupMethod, setSignupMethod] = useState<"email" | "phone" | "password">("email");

  useEffect(() => {
    if (identifier) {
      setError(null);
    }
  }, [identifier]);

  const validateIdentifier = (value: string, method: "email" | "phone"): boolean => {
    if (method === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (method === "phone") {
      return /^\+?\d{10,15}$/.test(value.replace(/\s/g, ""));
    }
    return false;
  };

  const validatePassword = (pwd: string): string | null => {
    if (pwd.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(pwd)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(pwd)) return "Password must contain at least one lowercase letter";
    if (!/[0-9]/.test(pwd)) return "Password must contain at least one number";
    return null;
  };

  const getPasswordStrength = (pwd: string): { score: number; label: string; color: string } => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 2) return { score, label: "Weak", color: "red" };
    if (score <= 4) return { score, label: "Medium", color: "yellow" };
    return { score, label: "Strong", color: "green" };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validation
      if (signupMethod === "password") {
        if (!identifier.includes("@")) {
          throw new Error("Please use a valid email address");
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
          throw new Error(passwordError);
        }

        if (password !== confirmPassword) {
          throw new Error("Passwords do not match");
        }

        console.log('[SignupForm] 🔐 Creating account with password...');

        const { data, error } = await supabase.auth.signUp({
          email: identifier,
          password: password,
          options: {
            emailRedirectTo: `https://riznetofficial.com/auth/mobile-callback`,
          },
        });

        if (error) {
          console.error('[SignupForm] ❌ Signup failed:', error.message);
          throw error;
        }

        console.log('[SignupForm] ✅ Signup response:', { 
          hasUser: !!data.user, 
          hasSession: !!data.session 
        });

        if (data.user && !data.session) {

          console.log('[SignupForm] 📧 Email confirmation required');
          
          toast.success("Account created!", {
            description: "Please check your email to verify your account",
            duration: 5000,
          });

          setTimeout(() => {
            router.push(`/login/verify?email=${encodeURIComponent(identifier)}&type=email-confirmation`);
          }, 500);
          
        } else if (data.session) {

          console.log('[SignupForm] ✅ Auto-login successful:', data.user?.email);
          
          toast.success("Account created successfully!", {
            description: "Welcome to Riz.Net",
          });


          setTimeout(() => {
            router.push("/dashboard");
            setTimeout(() => {
              router.refresh();
            }, 100);
          }, 500);
        }

      } else if (signupMethod === "email") {
        if (!validateIdentifier(identifier, "email")) {
          throw new Error("Invalid email format");
        }

        console.log('[SignupForm] 📧 Sending magic link to:', identifier);

        const { error } = await supabase.auth.signInWithOtp({
          email: identifier,
          options: {
            emailRedirectTo: `https://riznetofficial.com/auth/mobile-callback`,
          },
        });

        if (error) {
          console.error('[SignupForm] ❌ Magic link failed:', error.message);
          throw error;
        }

        console.log('[SignupForm] ✅ Magic link sent successfully');

        toast.success("Check your email!", {
          description: `We sent a magic link to ${identifier}`,
          duration: 5000,
        });

        setTimeout(() => {
          router.push(`/login/verify?email=${encodeURIComponent(identifier)}&type=email`);
        }, 500);

      } else if (signupMethod === "phone") {
        if (!validateIdentifier(identifier, "phone")) {
          throw new Error("Invalid phone number format");
        }

        console.log('[SignupForm] 📱 Sending OTP to:', identifier);

        const { error } = await supabase.auth.signInWithOtp({
          phone: identifier.replace(/\s/g, ""),
        });

        if (error) {
          console.error('[SignupForm] ❌ OTP send failed:', error.message);
          throw error;
        }

        console.log('[SignupForm] ✅ OTP sent successfully');

        toast.success("Check your phone!", {
          description: `We sent a verification code to ${identifier}`,
          duration: 5000,
        });

        setTimeout(() => {
          router.push(`/login/verify?phone=${encodeURIComponent(identifier)}&type=phone`);
        }, 500);
      }
      
    } catch (err: any) {
      console.error("[SignupForm] ❌ Signup error:", err);
      
 
      let message = "Failed to create account";
      
      if (err.message?.includes("User already registered")) {
        message = "An account with this email already exists. Please login instead.";
      } else if (err.message?.includes("Password")) {
        message = err.message;
      } else if (err.message?.includes("Too many requests")) {
        message = "Too many attempts. Please try again later";
      } else if (err.message?.includes("Email rate limit")) {
        message = "Too many emails sent. Please wait a moment";
      } else if (err.message) {
        message = err.message;
      }
      
      setError(message);
      toast.error("Signup failed", {
        description: message,
        duration: 5000,
      });
    } finally {

      if (error || signupMethod !== "password") {
        setLoading(false);
      }
    }
  };

  const passwordStrength = password ? getPasswordStrength(password) : null;

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <div className="auth-method-toggle">
        <button
          type="button"
          onClick={() => setSignupMethod("email")}
          className={`auth-method-btn ${signupMethod === "email" ? "active" : ""}`}
          disabled={loading}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => setSignupMethod("phone")}
          className={`auth-method-btn ${signupMethod === "phone" ? "active" : ""}`}
          disabled={loading}
        >
          Phone
        </button>
        <button
          type="button"
          onClick={() => setSignupMethod("password")}
          className={`auth-method-btn ${signupMethod === "password" ? "active" : ""}`}
          disabled={loading}
        >
          Password
        </button>
      </div>


      <div className="auth-field">
        <label className="auth-label">
          {signupMethod === "phone" ? "Phone Number" : "Email Address"}
        </label>
        <div className="auth-input-wrapper">
          <input
            type={signupMethod === "phone" ? "tel" : "email"}
            placeholder={signupMethod === "phone" ? "+62 " : "name@example.com"}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="auth-input"
            disabled={loading}
            required
            autoComplete={signupMethod === "phone" ? "tel" : "email"}
      />
        </div>
      </div>

      {signupMethod === "password" && (
        <>
          <div className="auth-field">
            <label className="auth-label">Password</label>
            <div className="auth-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="auth-input"
                style={{ paddingRight: "3rem" }}
                disabled={loading}
                required
                autoComplete="new-password"
          />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="auth-password-toggle"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={loading}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
            

            {password && passwordStrength && (
              <div className="auth-password-strength">
                <div className="strength-bar">
                  <div 
                    className={`strength-fill strength-${passwordStrength.color}`}
                    style={{ width: `${(passwordStrength.score / 6) * 100}%` }}
              />
                </div>
                <span className={`strength-label strength-text-${passwordStrength.color}`}>
                  {passwordStrength.label}
                </span>
              </div>
            )}
          </div>

          <div className="auth-field">
            <label className="auth-label">Confirm Password</label>
            <div className="auth-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`auth-input ${
                  confirmPassword && password !== confirmPassword ? 'auth-input-error' : ''
                }`}
                disabled={loading}
                required
                autoComplete="new-password"
          />
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="auth-field-error">Passwords do not match</p>
            )}
          </div>
        </>
      )}

      {error && (
        <div className="auth-error">
          <span>⚠️</span> {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !identifier}
        className="auth-submit"
      >
        {loading ? (
          <>
            <div className="auth-spinner"/>
            <span>
              {signupMethod === "password" ? "Creating Account..." : "Sending..."}
            </span>
          </>
        ) : signupMethod === "password" ? (
          "Create Account"
        ) : (
          `Send ${signupMethod === "email" ? "Magic Link" : "OTP Code"}`
        )}
      </button>

      <div className="auth-already">
        <span>Already have an account? </span>
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="auth-link"
          disabled={loading}
        >
          Log in
        </button>
      </div>

      <p className="auth-helper">
        {signupMethod === "password"
          ? "By creating an account, you agree to our Terms and Privacy Policy"
          : signupMethod === "email"
          ? "We'll send a magic link to your email to create your account"
          : "We'll send a 6-digit verification code via SMS"
        }
      </p>
    </form>
  );
}