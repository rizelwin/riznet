"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface PhoneNumberInputProps {
  value: string;
  onChange: (value: string) => void;
  countryCode?: string;
  onCountryCodeChange?: (code: string) => void;
}

const countryCodes = [
  { code: "+62", label: "ID", name: "Indonesia", flag: "🇮🇩" },
  { code: "+60", label: "MY", name: "Malaysia", flag: "🇲🇾" },
  { code: "+65", label: "SG", name: "Singapore", flag: "🇸🇬" },
  { code: "+66", label: "TH", name: "Thailand", flag: "🇹🇭" },
  { code: "+84", label: "VN", name: "Vietnam", flag: "🇻🇳" },
  { code: "+1", label: "US", name: "United States", flag: "🇺🇸" },
  { code: "+44", label: "UK", name: "United Kingdom", flag: "🇬🇧" },
  { code: "+81", label: "JP", name: "Japan", flag: "🇯🇵" },
];

export default function PhoneNumberInput({
  value,
  onChange,
  countryCode = "+62",
  onCountryCodeChange,
}: PhoneNumberInputProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const selectedCountry = countryCodes.find((c) => c.code === countryCode) || countryCodes[0];

  const formatPhoneNumber = (input: string) => {
    const numbers = input.replace(/\D/g, "");
    if (numbers.length <= 4) return numbers;
    if (numbers.length <= 8) return `${numbers.slice(0, 4)}-${numbers.slice(4)}`;
    return `${numbers.slice(0, 4)}-${numbers.slice(4, 8)}-${numbers.slice(8, 12)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    onChange(formatted);
  };

  const handleCountrySelect = (code: string) => {
    onCountryCodeChange?.(code);
    setShowDropdown(false);
  };

  return (
    <div className="Riznet-phone-input-container">
 
      <div className="Riznet-country-selector">
        <motion.button
          type="button"
          className="Riznet-country-button"
          onClick={() => setShowDropdown(!showDropdown)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="country-flag-emoji">{selectedCountry.flag}</span>
          <span className="country-code-text">{selectedCountry.code}</span>
          <ChevronDown 
            className={`Riznet-chevron ${showDropdown ? "rotated" : ""}`} 
            size={16} 
      />
        </motion.button>

        <AnimatePresence>
          {showDropdown && (
            <>
              <div 
                className="Riznet-dropdown-backdrop"
                onClick={() => setShowDropdown(false)}
          />


              <motion.div
                className="Riznet-country-dropdown"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                {countryCodes.map((country) => (
                  <motion.button
                    key={country.code}
                    className={`Riznet-country-option ${
                      country.code === countryCode ? "active" : ""
                    }`}
                    onClick={() => handleCountrySelect(country.code)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="option-flag-emoji">{country.flag}</span>
                    <div className="option-details">
                      <span className="option-name">{country.name}</span>
                      <span className="option-code">{country.code}</span>
                    </div>
                    {country.code === countryCode && (
                      <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </motion.button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

 
      <div className="Riznet-phone-input-wrapper">
        <input
          type="tel"
          value={value}
          onChange={handleChange}
          placeholder=""
          className="Riznet-phone-input"
          maxLength={14}
          autoComplete="tel"
    />
        {value && (
          <motion.button
            type="button"
            className="Riznet-clear-button"
            onClick={() => onChange("")}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </motion.button>
        )}
      </div>
    </div>
  );
}