"use client";

import { useState } from "react";
import RizNetSignupWrapper from "./_components/RizNetSignupWrapper";

export type SignupView = "form" | "qrcode";

export default function SignupClient() {
  const [view, setView] = useState<SignupView>("form");

  return <RizNetSignupWrapper view={view} setView={setView} />;
}
