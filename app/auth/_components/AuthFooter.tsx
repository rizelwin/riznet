"use client";

import Link from "next/link";

type AuthMode = "login" | "signup";

interface AuthFooterProps {
  mode: AuthMode;
}

export function AuthFooter({ mode }: AuthFooterProps) {
  return (
    <div className="auth-footer">
      <p className="auth-footer-text">
        Dengan {mode === "login" ? "masuk" : "mendaftar"}, Anda menyetujui{" "}
        <Link href="/terms" className="auth-footer-link">
          Syarat & Ketentuan
        </Link>{" "}
        dan{" "}
        <Link href="/legal/privacy" className="auth-footer-link">
          Kebijakan Privasi
        </Link>{" "}
        kami.
      </p>

      <div className="auth-footer-contact">
        <p className="auth-footer-contact-text">
          Butuh bantuan?{" "}
          <a
            href="https://wa.me/6282257660240"
            target="_blank"
            rel="noopener noreferrer"
            className="auth-footer-link"
          >
            Hubungi WhatsApp
          </a>
        </p>
      </div>
    </div>
  );
}