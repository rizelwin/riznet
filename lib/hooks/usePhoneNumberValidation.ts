"use client";

import { useState, useEffect } from "react";

interface ValidationResult {
  isValid: boolean;
  errorMessage: string;
  formattedDisplay: string;
  rawNumber: string;
}

export function usePhoneNumberValidation(phone: string, countryCode: string = "+62"): ValidationResult {
  const [result, setResult] = useState<ValidationResult>({
    isValid: false,
    errorMessage: "",
    formattedDisplay: "",
    rawNumber: "",
  });

  useEffect(() => {
    const raw = phone.replace(/\D/g, "");

    let formatted = raw;
    if (raw.length > 3 && raw.length <= 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3)}`;
    } else if (raw.length > 7) {
      formatted = `${raw.slice(0, 3)}-${raw.slice(3, 7)}-${raw.slice(7, 11)}`;
    }

    const indonesianPhoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{6,10}$/;
  
    const fullNumber = countryCode === "+62" && raw.startsWith("0") 
      ? `+62${raw.slice(1)}` 
      : `${countryCode}${raw}`;

    let isValid = false;
    let errorMessage = "";

    if (raw.length === 0) {
      errorMessage = "";
    } else if (raw.length < 9) {
      errorMessage = "Nomor telepon terlalu pendek";
    } else if (!indonesianPhoneRegex.test(fullNumber) && countryCode === "+62") {
      errorMessage = "Format nomor telepon tidak valid";
    } else {
      isValid = true;
    }

    setResult({
      isValid,
      errorMessage,
      formattedDisplay: formatted,
      rawNumber: raw,
    });
  }, [phone, countryCode]);

  return result;
}