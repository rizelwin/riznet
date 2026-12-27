// app/auth/_components/LoginMethodTabs.tsx
"use client";

import { useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";


export type LoginMethod = "phone" | "email";

interface LoginMethodTabsProps {
  activeTab: LoginMethod;
  setActiveTab: (tab: LoginMethod) => void;
}

interface TabConfig {
  id: LoginMethod;
  label: string;
  icon: React.ElementType;
  description: string;
}


const TABS: TabConfig[] = [
  {
    id: "phone",
    label: "Phone",
    icon: Phone,
    description: "Sign in with phone number",
  },
  {
    id: "email",
    label: "Email or Username",
    icon: Mail,
    description: "Sign in with email or username",
  },
];


export default function LoginMethodTabs({ 
  activeTab, 
  setActiveTab 
}: LoginMethodTabsProps) {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);


  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      let nextIndex: number | null = null;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          e.preventDefault();
          nextIndex = (currentIndex + 1) % TABS.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          e.preventDefault();
          nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
          break;
        case "Home":
          e.preventDefault();
          nextIndex = 0;
          break;
        case "End":
          e.preventDefault();
          nextIndex = TABS.length - 1;
          break;
        default:
          return;
      }

      if (nextIndex !== null) {
        const nextTab = TABS[nextIndex];
        setActiveTab(nextTab.id);
        tabsRef.current[nextIndex]?.focus();
      }
    },
    [setActiveTab]
  );

  useEffect(() => {
    const activeIndex = TABS.findIndex((tab) => tab.id === activeTab);
    if (activeIndex >= 0 && tabsRef.current[activeIndex]) {
      tabsRef.current[activeIndex]?.focus();
    }
  }, []);

  return (
    <div 
      className="mb-6"
      role="tablist"
      aria-label="Login method"
    >
      <div className="flex items-center justify-between gap-4 p-1 bg-[#2f3136]/50 rounded-xl border border-[#202225]">
        {TABS.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabsRef.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`
                relative flex-1 flex items-center justify-center gap-2 px-4 py-2.5 
                rounded-lg text-sm font-medium transition-all duration-200
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4aa]/50
                ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-200 hover:bg-[#36393f]/50"
                }
              `}
              title={tab.description}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#36393f] rounded-lg"
                  transition={{ 
                    type: "spring", 
                    stiffness: 380, 
                    damping: 30 
                  }}
                />
              )}

              <div className="relative z-10 flex items-center gap-2">
                <Icon 
                  className={`w-4 h-4 transition-colors duration-200 ${
                    isActive ? "text-[#00d4aa]" : "text-gray-400"
                  }`}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{tab.label}</span>
              </div>

              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#00d4aa] rounded-full"
                  transition={{ 
                    type: "spring", 
                    stiffness: 380, 
                    damping: 30 
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="sr-only" role="status" aria-live="polite">
        {TABS.find((tab) => tab.id === activeTab)?.description}
      </div>
    </div>
  );
}