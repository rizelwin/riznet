"use client";

import type { LoginView } from "../LoginClient";
import PhoneMockup from "./PhoneMockup";
import AuthForm from "./AuthForm";
import QRCodeLogin from "./QRCodeLogin";
import SocialButtons from "./SocialButtons";
import TermsCheckbox from "./TermsCheckbox";
import AuthToggle from "./AuthToggle";
import Image from "next/image";

interface Props {
  view: LoginView;
  setView: (v: LoginView) => void;
}

export default function RizNetLoginWrapper({ view, setView }: Props) {
  return (
    <div className="auth-container">
      {/* Animated Background */}
      <div className="auth-bg-orbs">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />
      </div>

      <div className="auth-phone-section">
        <PhoneMockup />
      </div>

      <div className="auth-form-section">
        <div className="auth-card">
          {/* Header */}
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
  <h1 className="auth-title">Welcome Back</h1>
  <p className="auth-subtitle">Sign in to access your Riz.Net account</p>
</div>


          {view === "form" ? (
            <>
              <AuthForm />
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