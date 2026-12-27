"use client";

interface SignupMethodTabsProps {
  method: "email" | "phone";
  onMethodChange: (method: "email" | "phone") => void;
}

export function SignupMethodTabs({ method, onMethodChange }: SignupMethodTabsProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <button
        type="button"
        onClick={() => onMethodChange("phone")}
        className={`text-base font-semibold transition-colors duration-200 ${
          method === "phone"
            ? "text-white"
            : "text-gray-400 hover:text-gray-300"
        }`}
      >
        Phone
      </button>
      
      <button
        type="button"
        onClick={() => onMethodChange("email")}
        className={`text-sm font-medium transition-colors duration-200 ${
          method === "email"
            ? "text-white"
            : "text-gray-400 hover:text-gray-300"
        }`}
      >
        Use email
      </button>
    </div>
  );
}