"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Lock } from "lucide-react";
import type { SignupMethod } from "./RizNetSignupWrapper";

interface LoginMethodTabsProps {
  activeMethod: SignupMethod;
  setActiveMethod: (method: SignupMethod) => void;
}

export default function LoginMethodTabs({
  activeMethod,
  setActiveMethod,
}: LoginMethodTabsProps) {
  const methods = [
    { id: "phone" as SignupMethod, icon: Phone, label: "Phone" },
    { id: "email" as SignupMethod, icon: Mail, label: "Email" },
    { id: "password" as SignupMethod, icon: Lock, label: "Password" },
  ];

  return (
    <div className="login-method-tabs">
      {methods.map((method) => {
        const Icon = method.icon;
        return (
          <motion.button
            key={method.id}
            onClick={() => setActiveMethod(method.id)}
            className={`login-method-tab ${
              activeMethod === method.id ? "active" : ""
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="tab-icon-wrapper">
              <Icon className="w-5 h-5"/>
            </div>
            <span className="tab-label">{method.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}