"use client";

import { motion } from "framer-motion";

type AuthMode = "login" | "signup";

interface AuthTabsProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
}

export function AuthTabs({ mode, onModeChange }: AuthTabsProps) {
  return (
    <div className="relative flex p-1 bg-[var(--riznet-bg-surface)] border border-[var(--riznet-border)] rounded-xl mb-6 backdrop-blur-sm">
      <motion.div
        className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-[var(--riznet-primary)] rounded-lg shadow-lg shadow-[var(--riznet-primary-glow)]"
        animate={{
          x: mode === "login" ? 0 : "100%",
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      />

      <button
        onClick={() => onModeChange("login")}
        className={`relative z-10 flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none ${
          mode === "login"
            ? "text-black"
            : "text-[var(--riznet-text-muted)] hover:text-[var(--riznet-text-primary)]"
        }`}
      >
        Masuk
      </button>

      <button
        onClick={() => onModeChange("signup")}
        className={`relative z-10 flex-1 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none ${
          mode === "signup"
            ? "text-black"
            : "text-[var(--riznet-text-muted)] hover:text-[var(--riznet-text-primary)]"
        }`}
      >
        Daftar
      </button>
    </div>
  );
}