"use client";

import { useState } from "react";
import CountryCodeSelector from "./CountryCodeSelector";

interface Props {
  value: string;
  onChange: (value: string) => void;
  countryCode: string;
  onCountryCodeChange: (code: string) => void;
  placeholder?: string;
}

export default function PhoneNumberInput({ 
  value, 
  onChange, 
  countryCode, 
  onCountryCodeChange,
  placeholder = "Phone number"
}: Props) {
  return (
    <div className="flex gap-2">
      <CountryCodeSelector
        value={countryCode}
        onChange={onCountryCodeChange}
      />
      <input
        type="tel"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        placeholder={placeholder}
        className="flex-1 px-4 py-3 bg-[#2f3136] border border-[#202225] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
      />
    </div>
  );
}