"use client";

interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function TermsCheckbox({ checked, onChange }: TermsCheckboxProps) {
  return (
    <div className="terms-checkbox">
      <input
        type="checkbox"
        id="terms-checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
  />
      <label htmlFor="terms-checkbox" className="terms-text">
        By continuing, you agree to our{" "}
        <a href="/terms" target="_blank" rel="noopener noreferrer">
          Terms of Service
        </a>{" "}
        and acknowledge that you have read our{" "}
        <a href="/privacy" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>
        .
      </label>
    </div>
  );
}