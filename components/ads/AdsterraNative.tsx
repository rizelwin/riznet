// components/ads/AdsterraNative.tsx
"use client";

import { useEffect, useRef } from "react";

interface AdsterraNativeProps {
  className?: string;
}

export default function AdsterraNative({ className = "" }: AdsterraNativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || hasLoadedRef.current) return;
    hasLoadedRef.current = true;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = "https://pl31205990.profitableratecpmnetwork.com/e29124dada137bddf8ab7f2444053e35/invoke.js";
    
    const container = document.createElement("div");
    container.id = "container-e29124dada137bddf8ab7f2444053e35";
    
    containerRef.current.appendChild(script);
    containerRef.current.appendChild(container);

  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`my-8 flex justify-center w-full ${className}`}
    />
  );
}