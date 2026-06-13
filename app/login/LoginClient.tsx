"use client";

import { useState } from "react";
import RizNetLoginWrapper from "./_components/RizNetLoginWrapper.tsx";

export type LoginView = "form" | "qrcode";

export default function LoginClient() {
  const [view, setView] = useState<LoginView>("form");

  return <RizNetLoginWrapper view={view} setView={setView} />;
}