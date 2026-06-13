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
