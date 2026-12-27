"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
  showDetails?: boolean;
}

interface PasswordCriteria {
  label: string;
  met: boolean;
}

export function PasswordStrength({ password, showDetails = true }: PasswordStrengthProps) {
  const getStrength = (pass: string): number => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (pass.length >= 12) strength++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
    if (/\d/.test(pass)) strength++;
    if (/[^a-zA-Z\d]/.test(pass)) strength++;
    return strength;
  };

  const strength = getStrength(password);
  const maxStrength = 5;

  const getStrengthLabel = () => {
    switch (strength) {
      case 0:
      case 1:
        return { text: "Sangat Lemah", color: "bg-red-500" };
      case 2:
        return { text: "Lemah", color: "bg-orange-500" };
      case 3:
        return { text: "Cukup", color: "bg-yellow-500" };
      case 4:
        return { text: "Kuat", color: "bg-blue-500" };
      case 5:
        return { text: "Sangat Kuat", color: "bg-green-500" };
      default:
        return { text: "", color: "bg-gray-200" };
    }
  };

  const strengthLabel = getStrengthLabel();

  const criteria: PasswordCriteria[] = [
    { label: "Minimal 8 karakter", met: password.length >= 8 },
    { label: "Minimal 12 karakter (disarankan)", met: password.length >= 12 },
    { label: "Huruf besar dan kecil", met: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: "Angka", met: /\d/.test(password) },
    { label: "Karakter khusus (!@#$%^&*)", met: /[^a-zA-Z\d]/.test(password) },
  ];

  if (!password) return null;

  return (
    <div className="password-strength-container">
      {/* Strength Meter */}
      <div className="space-y-2">
        <div className="flex gap-1">
          {Array.from({ length: maxStrength }).map((_, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{
                backgroundColor: index < strength 
                  ? strength <= 1 
                    ? "#ef4444" 
                    : strength <= 2 
                      ? "#f97316" 
                      : strength <= 3 
                        ? "#eab308" 
                        : strength <= 4 
                          ? "#3b82f6" 
                          : "#22c55e"
                  : "#374151",
              }}
              transition={{ duration: 0.3 }}
              className="h-1.5 flex-1 rounded-full"
            />
          ))}
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">Kekuatan Password</span>
          <motion.span 
            key={strengthLabel.text}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`font-medium ${strength <= 1 ? 'text-red-400' : strength <= 2 ? 'text-orange-400' : strength <= 3 ? 'text-yellow-400' : strength <= 4 ? 'text-blue-400' : 'text-green-400'}`}
          >
            {strengthLabel.text}
          </motion.span>
        </div>
      </div>

      {/* Criteria Details */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 space-y-2 overflow-hidden"
          >
            <div className="text-xs text-gray-400 mb-2">Persyaratan Password:</div>
            {criteria.map((criterion, index) => (
              <motion.div
                key={criterion.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-2 text-xs"
              >
                {criterion.met ? (
                  <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                ) : (
                  <X className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                )}
                <span className={criterion.met ? "text-green-400" : "text-gray-500"}>
                  {criterion.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}