"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function PhoneMockup() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [targetScrollY, setTargetScrollY] = useState(0);

  // Pages to cycle through
  const pages = [
    { path: "/", label: "Home" },
    { path: "/contact", label: "Contact" },
    { path: "/update-news", label: "News" },
    { path: "/downloads", label: "Downloads" },
  ];

  // Smooth scroll animation with requestAnimationFrame
  useEffect(() => {
    let animationFrameId: number;
    let pageTimeout: NodeJS.Timeout;
    let scrollStartTime: number;
    const scrollDuration = 6000; // 6 seconds to scroll
    const waitDuration = 2000; // 2 seconds wait at bottom
    const totalDuration = scrollDuration + waitDuration;

    const animateScroll = (timestamp: number) => {
      if (!scrollStartTime) scrollStartTime = timestamp;
      const elapsed = timestamp - scrollStartTime;
      const progress = Math.min(elapsed / scrollDuration, 1);
      
      // Easing function for smooth acceleration/deceleration
      const easeInOutCubic = (t: number) => {
        return t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const easedProgress = easeInOutCubic(progress);
      const maxScroll = 600; // Maximum scroll distance
      const newScrollY = easedProgress * maxScroll;
      
      setScrollY(newScrollY);
      
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.scrollTo({
          top: newScrollY,
          behavior: "auto",
        });
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateScroll);
      } else {
        // Wait at bottom, then go to next page
        pageTimeout = setTimeout(() => {
          setCurrentPage((prev) => (prev + 1) % pages.length);
          scrollStartTime = 0;
          setScrollY(0);
        }, waitDuration);
      }
    };

    if (!isLoading) {
      animationFrameId = requestAnimationFrame(animateScroll);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (pageTimeout) {
        clearTimeout(pageTimeout);
      }
    };
  }, [currentPage, isLoading]);

  // Handle iframe load
  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  // Handle page change
  useEffect(() => {
    if (iframeRef.current) {
      setIsLoading(true);
      setScrollY(0);
    }
  }, [currentPage]);

  return (
    <div
      style={{
        position: "relative",
        width: "280px",
        height: "580px",
        background: "linear-gradient(180deg, #3a3a3a 0%, #1a1a1a 50%, #0a0a0a 100%)",
        borderRadius: "45px",
        padding: "10px",
        boxShadow: `
          0 0 0 1px rgba(255, 255, 255, 0.15),
          0 0 0 2px rgba(0, 0, 0, 0.9),
          0 20px 50px rgba(0, 0, 0, 0.5),
          0 0 100px rgba(0, 0, 0, 0.3),
          inset 0 0 20px rgba(255, 255, 255, 0.05)
        `,
      }}
    >
      {/* Side Buttons - iPhone Style */}
      {/* Action Button (Left Top) */}
      <div
        style={{
          position: "absolute",
          left: "-2px",
          top: "85px",
          width: "3px",
          height: "28px",
          background: "linear-gradient(90deg, #2a2a2a, #1a1a1a)",
          borderRadius: "2px 0 0 2px",
          boxShadow: "inset 0 0 2px rgba(0,0,0,0.8)",
        }}
      />
      {/* Volume Up (Left Middle) */}
      <div
        style={{
          position: "absolute",
          left: "-2px",
          top: "130px",
          width: "3px",
          height: "45px",
          background: "linear-gradient(90deg, #2a2a2a, #1a1a1a)",
          borderRadius: "2px 0 0 2px",
          boxShadow: "inset 0 0 2px rgba(0,0,0,0.8)",
        }}
      />
      {/* Volume Down (Left Bottom) */}
      <div
        style={{
          position: "absolute",
          left: "-2px",
          top: "180px",
          width: "3px",
          height: "45px",
          background: "linear-gradient(90deg, #2a2a2a, #1a1a1a)",
          borderRadius: "2px 0 0 2px",
          boxShadow: "inset 0 0 2px rgba(0,0,0,0.8)",
        }}
      />
      {/* Power Button (Right) */}
      <div
        style={{
          position: "absolute",
          right: "-2px",
          top: "150px",
          width: "3px",
          height: "65px",
          background: "linear-gradient(270deg, #2a2a2a, #1a1a1a)",
          borderRadius: "0 2px 2px 0",
          boxShadow: "inset 0 0 2px rgba(0,0,0,0.8)",
        }}
      />

      {/* Dynamic Island - iPhone 14/15/16/17 Pro Style */}
      <div
        style={{
          position: "absolute",
          top: "14px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "110px",
          height: "34px",
          background: "#000",
          borderRadius: "20px",
          zIndex: 50,
          boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
        }}
      >
        {/* Camera */}
        <div
          style={{
            position: "absolute",
            right: "14px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "10px",
            height: "10px",
            background: "radial-gradient(circle, #0a0a1a 0%, #000 100%)",
            borderRadius: "50%",
            boxShadow: "inset 0 0 3px rgba(0,0,0,1)",
          }}
        />
      </div>

      {/* Status Bar - iOS Style */}
      <div
        style={{
          position: "absolute",
          top: "16px",
          left: "22px",
          right: "22px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 40,
          color: "white",
          fontSize: "13px",
          fontWeight: 600,
          fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
        }}
      >
        {/* Time */}
        <span style={{ letterSpacing: "0.3px" }}>9:41</span>
        
        {/* Status Icons - iOS Style */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {/* Signal Strength - iOS Style */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
            <rect x="0" y="8" width="3" height="4" rx="0.5" />
            <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
            <rect x="9" y="2" width="3" height="10" rx="0.5" />
            <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3" />
          </svg>
          
          {/* WiFi - iOS Style */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" style={{ marginLeft: "2px" }}>
            <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
            <path d="M8 6c2.5 0 4.5 1 5.5 2 .3.3.3.7 0 1-.3.3-.7.3-1 0-.7-.7-2.2-1.5-4.5-1.5S3.7 8.3 3 9c-.3.3-.7.3-1 0-.3-.3-.3-.7 0-1 1-1 3-2 5.5-2z" opacity="0.6" />
            <path d="M8 2.5c3.5 0 6.5 1.5 8 3 .3.3.3.7 0 1-.3.3-.7.3-1 0-1.2-1.2-3.7-2.5-7-2.5S2.2 5.3 1 6.5c-.3.3-.7.3-1 0-.3-.3-.3-.7 0-1 1.5-1.5 4.5-3 8-3z" opacity="0.4" />
          </svg>
          
          {/* Battery - iOS Style */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "2px",
            marginLeft: "2px"
          }}>
            <div style={{
              width: "24px",
              height: "11px",
              border: "1px solid rgba(255,255,255,0.6)",
              borderRadius: "3px",
              padding: "1px",
              position: "relative",
            }}>
              <div style={{
                width: "75%",
                height: "100%",
                background: "white",
                borderRadius: "2px",
              }} />
            </div>
            {/* Battery cap */}
            <div style={{
              width: "2px",
              height: "5px",
              background: "rgba(255,255,255,0.6)",
              borderRadius: "0 1px 1px 0",
            }} />
          </div>
        </div>
      </div>

      {/* Screen Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: "#fff",
          borderRadius: "36px",
          overflow: "hidden",
          boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Loading Overlay */}
        {isLoading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #fe2c55 0%, #ff0050 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 20,
              transition: "opacity 0.3s ease",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                border: "3px solid rgba(255, 255, 255, 0.3)",
                borderTopColor: "white",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
            <p
              style={{
                color: "white",
                marginTop: "10px",
                fontSize: "12px",
                fontWeight: 500,
                opacity: 0.9,
              }}
            >
              Loading...
            </p>
          </div>
        )}

        {/* IFRAME */}
        <iframe
          ref={iframeRef}
          key={pages[currentPage].path}
          src={pages[currentPage].path}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
            pointerEvents: "none",
            backgroundColor: "white",
          }}
          onLoad={handleIframeLoad}
          title="Riz.Net Preview"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />

        {/* Page Indicator - Smaller */}
        <div
          style={{
            position: "absolute",
            top: "58px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0, 0, 0, 0.6)",
            color: "white",
            padding: "4px 12px",
            borderRadius: "12px",
            fontSize: "11px",
            fontWeight: 600,
            zIndex: 30,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            letterSpacing: "0.3px",
          }}
        >
          {pages[currentPage].label}
        </div>

        {/* Progress Dots - Smaller */}
        <div
          style={{
            position: "absolute",
            bottom: "14px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "6px",
            zIndex: 30,
            background: "rgba(0, 0, 0, 0.4)",
            padding: "6px 10px",
            borderRadius: "14px",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          {pages.map((_, i) => (
            <div
              key={i}
              style={{
                width: currentPage === i ? "18px" : "5px",
                height: "5px",
                borderRadius: "3px",
                background:
                  currentPage === i ? "white" : "rgba(255, 255, 255, 0.4)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Home Indicator - iPhone Style */}
      <div
        style={{
          position: "absolute",
          bottom: "7px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "110px",
          height: "4px",
          background: "rgba(255, 255, 255, 0.4)",
          borderRadius: "2px",
          zIndex: 40,
        }}
      />

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}