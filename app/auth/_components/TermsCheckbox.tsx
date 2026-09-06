"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  termsText?: string;
  privacyText?: string;
  prefixText?: string;
  andText?: string;
}

export default function TermsCheckbox({ 
  checked, 
  onChange,
  termsText = "Terms",
  privacyText = "Privacy Policy",
  prefixText = "I agree to the",
  andText = "and",
}: TermsCheckboxProps) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
        aria-label={`${prefixText} ${termsText} ${andText} ${privacyText}`}
      />
      
      <div className="relative flex-shrink-0 mt-0.5">
        <motion.div
          animate={{
            backgroundColor: checked ? "rgb(37, 99, 235)" : "rgb(255, 255, 255)",
            borderColor: checked ? "rgb(37, 99, 235)" : "rgb(209, 213, 219)",
          }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 rounded-md border-2 flex items-center justify-center
                     dark:bg-gray-800 dark:border-gray-600
                     group-hover:border-blue-400 dark:group-hover:border-blue-400
                     transition-colors duration-200"
        >
          <motion.div
            initial={false}
            animate={{
              scale: checked ? 1 : 0,
              opacity: checked ? 1 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
            }}
          >
            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 rounded-md pointer-events-none">
          <div className="absolute inset-0 rounded-md ring-offset-0 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2" />
        </div>
      </div>

      <span className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
        {prefixText}{" "}
        <a
          href="/terms"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline font-medium transition-colors duration-200"
        >
          {termsText}
        </a>{" "}
        {andText}{" "}
        <a
          href="/legal/privacy"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline font-medium transition-colors duration-200"
        >
          {privacyText}
        </a>
      </span>
    </label>
  );
}