"use client";

import { motion } from "framer-motion";

interface LoginMethodTabsProps {
  activeTab: "phone" | "password" | "email" | "qrcode";
  setActiveTab: (tab: "phone" | "password" | "email" | "qrcode") => void;
}

const loginMethods = [
  {
    id: "phone" as const,
    label: "Phone",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
  },
  {
    id: "password" as const,
    label: "Password",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
  },
  {
    id: "email" as const,
    label: "Email",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    id: "qrcode" as const,
    label: "QR Code",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
] as const;

export default function LoginMethodTabs({ activeTab, setActiveTab }: LoginMethodTabsProps) {
  return (
    <div className="login-method-tabs">
      {loginMethods.map((method) => (
        <motion.button
          key={method.id}
          onClick={() => setActiveTab(method.id)}
          className={`login-method-tab ${activeTab === method.id ? "active" : ""}`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <div className="tab-icon-wrapper">
            {method.icon}
          </div>
          <span className="tab-label">{method.label}</span>
          {activeTab === method.id && (
            <motion.div
              className="tab-active-indicator"
              layoutId="tabIndicator"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
          )}
        </motion.button>
      ))}
    </div>
  );
}