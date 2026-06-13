"use client";

import { useState } from "react";
import Link from "next/link";

export default function TermsCheckbox() {
  const [agreed, setAgreed] = useState(false);

  return (
    <label className="auth-terms">
      <input
        type="checkbox"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
      />
      <span>
        I agree to the{" "}
        <Link href="/terms">Terms of Service</Link>
        {" "}and acknowledge that I have read the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </span>
    </label>
  );
}
