"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showStrength?: boolean;
}

export default function PasswordInput({
  value,
  onChange,
  placeholder = "Enter your password",
  showStrength = true,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const getPasswordStrength = (pwd: string): { score: number; label: string; color: string } => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 2) return { score, label: "Weak", color: "weak" };
    if (score <= 4) return { score, label: "Medium", color: "medium" };
    return { score, label: "Strong", color: "strong" };
  };

  const strength = value ? getPasswordStrength(value) : null;

  return (
    <div className="Riznet-password-wrapper">
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="Riznet-input-field pr-12"
          autoComplete={showPassword ? "off" : "current-password"}
    />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
          tabIndex={-1}
        >
          {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
        </button>
      </div>

      {showStrength && value && strength && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="Riznet-password-strength"
        >
          <div className="Riznet-strength-bar">
            <div className={`Riznet-strength-fill ${strength.color}`}/>
          </div>
          <span className={`Riznet-strength-label ${strength.color}`}>
            {strength.label}
          </span>
        </motion.div>
      )}
    </div>
  );
}