# ============================================
# Riz.Net - Setup Signup Page (Copy from Login)
# ============================================

$ErrorActionPreference = "Stop"

Write-Host "🚀 Starting signup page setup..." -ForegroundColor Cyan

# Define paths
$loginPath = "app/login"
$signupPath = "app/signup"

# Check if login folder exists
if (-not (Test-Path $loginPath)) {
    Write-Host "❌ Error: Login folder not found at $loginPath" -ForegroundColor Red
    exit 1
}

# Create signup folder structure
Write-Host " Creating signup folder structure..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "$signupPath/_components" | Out-Null

# Copy and modify files
Write-Host "📋 Copying and modifying files..." -ForegroundColor Yellow

# 1. Copy page.tsx
$pageContent = @'
import { Metadata } from "next";
import { Suspense } from "react";
import SignupClient from "./SignupClient";

export const metadata: Metadata = {
  title: "Sign up for Riz.Net | Create Account",
  description: "Create your Riz.Net account for repair tracking, service history, and 24/7 consultation.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black dark:border-white" />
        </div>
      }
    >
      <SignupClient />
    </Suspense>
  );
}
'@
Set-Content -Path "$signupPath/page.tsx" -Value $pageContent -Encoding UTF8
Write-Host "  ✅ Created page.tsx" -ForegroundColor Green

# 2. Copy SignupClient.tsx (similar to LoginClient.tsx)
$signupClientContent = @'
"use client";

import { useState } from "react";
import RizNetSignupWrapper from "./_components/RizNetSignupWrapper";

export type SignupView = "form" | "qrcode";

export default function SignupClient() {
  const [view, setView] = useState<SignupView>("form");

  return <RizNetSignupWrapper view={view} setView={setView} />;
}
'@
Set-Content -Path "$signupPath/SignupClient.tsx" -Value $signupClientContent -Encoding UTF8
Write-Host "  ✅ Created SignupClient.tsx" -ForegroundColor Green

# 3. Copy layout.tsx
$layoutContent = @'
import { ReactNode } from "react";
import "./auth.css";

export default function SignupLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
'@
Set-Content -Path "$signupPath/layout.tsx" -Value $layoutContent -Encoding UTF8
Write-Host "  ✅ Created layout.tsx" -ForegroundColor Green

# 4. Copy auth.css from login
if (Test-Path "$loginPath/auth.css") {
    Copy-Item "$loginPath/auth.css" "$signupPath/auth.css" -Force
    Write-Host "  ✅ Copied auth.css" -ForegroundColor Green
}

# 5. Copy PhoneMockup.tsx
if (Test-Path "$loginPath/_components/PhoneMockup.tsx") {
    Copy-Item "$loginPath/_components/PhoneMockup.tsx" "$signupPath/_components/PhoneMockup.tsx" -Force
    Write-Host "  ✅ Copied PhoneMockup.tsx" -ForegroundColor Green
}

# 6. Create RizNetSignupWrapper.tsx (similar to RizNetLoginWrapper.tsx)
$signupWrapperContent = @'
"use client";

import type { SignupView } from "../SignupClient";
import PhoneMockup from "./PhoneMockup";
import SignupForm from "./SignupForm";
import QRCodeLogin from "./QRCodeLogin";
import SocialButtons from "./SocialButtons";
import TermsCheckbox from "./TermsCheckbox";
import AuthToggle from "./AuthToggle";
import Image from "next/image";

interface Props {
  view: SignupView;
  setView: (v: SignupView) => void;
}

export default function RizNetSignupWrapper({ view, setView }: Props) {
  return (
    <div className="auth-container">
      {/* Animated Background */}
      <div className="auth-bg-orbs">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>

      {/* LEFT: Phone Mockup */}
      <div className="auth-phone-section">
        <PhoneMockup />
      </div>

      {/* RIGHT: Form */}
      <div className="auth-form-section">
        <div className="auth-card">
          {/* Header */}
          <div className="auth-header">
            <Image
              src="/icon.png"
              alt="Riz.Net Logo"
              width={120}
              height={120}
              className="auth-logo"
              priority
            />
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Sign up to get started with Riz.Net</p>
          </div>

          {/* Form or QR Code */}
          {view === "form" ? (
            <>
              <SignupForm />
              <div className="auth-divider">
                <span>Or continue with</span>
              </div>
              <SocialButtons onSwitchToQR={() => setView("qrcode")} />
            </>
          ) : (
            <QRCodeLogin onBack={() => setView("form")} />
          )}

          <TermsCheckbox />
        </div>

        <div className="auth-toggle-wrapper">
          <AuthToggle />
        </div>
      </div>
    </div>
  );
}
'@
Set-Content -Path "$signupPath/_components/RizNetSignupWrapper.tsx" -Value $signupWrapperContent -Encoding UTF8
Write-Host "  ✅ Created RizNetSignupWrapper.tsx" -ForegroundColor Green

# 7. Copy and modify AuthForm.tsx to SignupForm.tsx
if (Test-Path "$loginPath/_components/AuthForm.tsx") {
    $signupFormContent = Get-Content "$loginPath/_components/AuthForm.tsx" -Raw -Encoding UTF8
    # Replace login-specific text with signup text
    $signupFormContent = $signupFormContent -replace "Welcome back!", "Account created successfully!"
    $signupFormContent = $signupFormContent -replace "Sign In", "Sign Up"
    $signupFormContent = $signupFormContent -replace "Login berhasil!", "Pendaftaran berhasil!"
    $signupFormContent = $signupFormContent -replace "Selamat datang kembali!", "Silakan cek email Anda untuk konfirmasi."
    $signupFormContent = $signupFormContent -replace "Login gagal", "Pendaftaran gagal"
    $signupFormContent = $signupFormContent -replace "Login Gagal", "Pendaftaran Gagal"
    $signupFormContent = $signupFormContent -replace "Email atau password salah", "Email sudah terdaftar atau format tidak valid"
    $signupFormContent = $signupFormContent -replace "Email belum dikonfirmasi", "Email sudah terdaftar"
    $signupFormContent = $signupFormContent -replace "Forgot password\?", "Already have an account? [Log in](/login)"
    $signupFormContent = $signupFormContent -replace "/post-login", "/login?signup=success"
    $signupFormContent = $signupFormContent -replace "export default function AuthForm", "export default function SignupForm"
    
    Set-Content -Path "$signupPath/_components/SignupForm.tsx" -Value $signupFormContent -Encoding UTF8
    Write-Host "  ✅ Created SignupForm.tsx (modified from AuthForm.tsx)" -ForegroundColor Green
}

# 8. Copy QRCodeLogin.tsx
if (Test-Path "$loginPath/_components/QRCodeLogin.tsx") {
    Copy-Item "$loginPath/_components/QRCodeLogin.tsx" "$signupPath/_components/QRCodeLogin.tsx" -Force
    Write-Host "  ✅ Copied QRCodeLogin.tsx" -ForegroundColor Green
}

# 9. Copy SocialButtons.tsx
if (Test-Path "$loginPath/_components/SocialButtons.tsx") {
    Copy-Item "$loginPath/_components/SocialButtons.tsx" "$signupPath/_components/SocialButtons.tsx" -Force
    Write-Host "  ✅ Copied SocialButtons.tsx" -ForegroundColor Green
}

# 10. Copy TermsCheckbox.tsx
if (Test-Path "$loginPath/_components/TermsCheckbox.tsx") {
    Copy-Item "$loginPath/_components/TermsCheckbox.tsx" "$signupPath/_components/TermsCheckbox.tsx" -Force
    Write-Host "  ✅ Copied TermsCheckbox.tsx" -ForegroundColor Green
}

# 11. Create AuthToggle.tsx (modified for signup)
$authToggleContent = @'
import Link from "next/link";

export default function AuthToggle() {
  return (
    <p className="auth-toggle">
      Already have an account?{" "}
      <Link href="/login">Log in</Link>
    </p>
  );
}
'@
Set-Content -Path "$signupPath/_components/AuthToggle.tsx" -Value $authToggleContent -Encoding UTF8
Write-Host "  ✅ Created AuthToggle.tsx (modified for signup)" -ForegroundColor Green

Write-Host ""
Write-Host "✅ Signup page setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📁 Files created:" -ForegroundColor Cyan
Write-Host "  - app/signup/page.tsx" -ForegroundColor White
Write-Host "  - app/signup/SignupClient.tsx" -ForegroundColor White
Write-Host "  - app/signup/layout.tsx" -ForegroundColor White
Write-Host "  - app/signup/auth.css" -ForegroundColor White
Write-Host "  - app/signup/_components/RizNetSignupWrapper.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/SignupForm.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/PhoneMockup.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/QRCodeLogin.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/SocialButtons.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/TermsCheckbox.tsx" -ForegroundColor White
Write-Host "  - app/signup/_components/AuthToggle.tsx" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Next steps:" -ForegroundColor Yellow
Write-Host "  1. Run: pnpm dev" -ForegroundColor White
Write-Host "  2. Open: http://localhost:3000/signup" -ForegroundColor White
Write-Host ""