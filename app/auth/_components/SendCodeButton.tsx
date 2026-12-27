"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface SendCodeButtonProps {
  onSend: () => void | Promise<void>;
  isLoading: boolean;
  phoneNumber?: string;
  email?: string;
  cooldownSeconds?: number;
  disabled?: boolean;
}

export default function SendCodeButton({
  onSend,
  isLoading,
  phoneNumber,
  email,
  cooldownSeconds = 60,
  disabled = false,
}: SendCodeButtonProps) {
  const [cooldown, setCooldown] = useState(0);
  const [canSend, setCanSend] = useState(true);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanSend(true);
    }
  }, [cooldown]);

  const handleSend = async () => {
    if (!canSend || isLoading || disabled) return;

    await onSend();
    setCooldown(cooldownSeconds);
    setCanSend(false);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const isDisabled = !canSend || isLoading || disabled || (!phoneNumber && !email);

  return (
    <motion.button
      type="button"
      onClick={handleSend}
      disabled={isDisabled}
      className={`send-code-button ${!canSend ? "cooldown" : ""}`}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
    >
      {isLoading ? (
        <>
          <span className="spinner"/>
          Sending...
        </>
      ) : cooldown > 0 ? (
        <>
          <span className="cooldown-icon">⏱️</span>
          Resend in {formatTime(cooldown)}
        </>
      ) : (
        <>
          <span className="send-icon">📤</span>
          Send Verification Code
        </>
      )}
    </motion.button>
  );
}