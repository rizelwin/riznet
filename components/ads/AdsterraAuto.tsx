// components/ads/AdsterraAuto.tsx
"use client";

import { useEffect, useRef } from "react";

interface AdsterraBannerProps {
  position?: "top" | "middle" | "bottom";
  className?: string;
}

export default function AdsterraBanner({ position = "middle", className = "" }: AdsterraBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || hasLoadedRef.current) return;
    hasLoadedRef.current = true;
    
    containerRef.current.innerHTML = "";

    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.innerHTML = `
      atOptions = {
        'key' : '3eaedb3a2b080051720ddd50da829cbd',
        'format' : 'iframe',
        'height' : 300,
        'width' : 160,
        'params' : {}
      };
    `;
    containerRef.current.appendChild(configScript);

    const invokeScript = document.createElement("script");
    invokeScript.type = "text/javascript";
    invokeScript.src = "https://www.highrevenueformat.com/3eaedb3a2b080051720ddd50da829cbd/invoke.js";
    invokeScript.async = true;
    containerRef.current.appendChild(invokeScript);

  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`my-6 flex justify-center w-full min-h-[300px] bg-zinc-100 dark:bg-zinc-800/50 rounded-lg overflow-hidden ${className}`}
    />
  );
}