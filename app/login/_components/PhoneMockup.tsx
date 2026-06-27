"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Page {
  path: string;
  label: string;
}

export function PhoneMockup() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [maxScroll, setMaxScroll] = useState(800);

  const pages: Page[] = [
    { path: "/", label: "Home" },
    { path: "/contact", label: "Contact" },
    { path: "/update-news", label: "Latest Update" },
    { path: "/help", label: "AI Assistant" },
  ];

  const currentPageData = pages[currentPage];

  const detectScrollHeight = useCallback(() => {
    if (!iframeRef.current?.contentWindow) return;
    
    try {
      const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
      const scrollHeight = iframeDoc.documentElement.scrollHeight;
      const viewportHeight = iframeDoc.documentElement.clientHeight;
      const calculatedMaxScroll = Math.max(scrollHeight - viewportHeight, 500);
      

      if (currentPageData.path === "/contact") {
        setMaxScroll(Math.max(calculatedMaxScroll, 1200));
      } else {
        setMaxScroll(calculatedMaxScroll);
      }
    } catch (e) {

      if (currentPageData.path === "/contact") {
        setMaxScroll(1200);
      } else {
        setMaxScroll(800);
      }
    }
  }, [currentPageData.path]);


  useEffect(() => {
    let animationFrameId: number;
    let pageTimeout: NodeJS.Timeout;
    let scrollStartTime: number;
    
    const scrollDuration = 6000;
    const waitDuration = 2500;
    const startScrollDelay = 1000;

    const animateScroll = (timestamp: number) => {
      if (!scrollStartTime) scrollStartTime = timestamp;
      const elapsed = timestamp - scrollStartTime;
      const progress = Math.min(elapsed / scrollDuration, 1);
      

      const easeInOutQuart = (t: number) => {
        return t < 0.5
          ? 8 * t * t * t * t
          : 1 - Math.pow(-2 * t + 2, 4) / 2;
      };

      const easedProgress = easeInOutQuart(progress);
      const newScrollY = easedProgress * maxScroll;
      
      if (iframeRef.current?.contentWindow) {
        try {
          iframeRef.current.contentWindow.scrollTo({
            top: newScrollY,
            behavior: "auto",
          });
        } catch (e) {

        }
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateScroll);
      } else {
 
        pageTimeout = setTimeout(() => {
          setCurrentPage((prev) => (prev + 1) % pages.length);
          scrollStartTime = 0;
        }, waitDuration);
      }
    };

    if (!isLoading && !hasError) {

      const startTimeout = setTimeout(() => {
        animationFrameId = requestAnimationFrame(animateScroll);
      }, startScrollDelay);

      return () => {
        clearTimeout(startTimeout);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        if (pageTimeout) clearTimeout(pageTimeout);
      };
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (pageTimeout) clearTimeout(pageTimeout);
    };
  }, [currentPage, isLoading, hasError, maxScroll, pages.length]);

 
  const handleIframeLoad = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
    

    setTimeout(() => {
      detectScrollHeight();
    }, 500);
  }, [detectScrollHeight]);


  const handleIframeError = useCallback(() => {
    setIsLoading(false);
    setHasError(true);
  }, []);


  useEffect(() => {
    if (iframeRef.current) {
      setIsLoading(true);
      setMaxScroll(currentPageData.path === "/contact" ? 1200 : 800);
    }
  }, [currentPage, currentPageData.path]);


  const [currentTime, setCurrentTime] = useState("9:41");
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", { 
          hour: "numeric", 
          minute: "2-digit",
          hour12: false 
        })
      );
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="phone-mockup-wrapper">
 
      <div className="phone-frame">
        {/* Side Buttons */}
        <div className="phone-button phone-button-action" />
        <div className="phone-button phone-button-volume-up" />
        <div className="phone-button phone-button-volume-down" />
        <div className="phone-button phone-button-power" />

 
        <div className="dynamic-island">
          <div className="dynamic-island-camera" />
        </div>

          <div className="status-bar">
          <span className="status-time">{currentTime}</span>
          <div className="status-icons">
 
            <svg className="signal-icon" viewBox="0 0 16 12" fill="currentColor">
              <rect x="0" y="8" width="3" height="4" rx="0.5"/>
              <rect x="4.5" y="5" width="3" height="7" rx="0.5"/>
              <rect x="9" y="2" width="3" height="10" rx="0.5"/>
              <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3"/>
            </svg>

            <svg className="wifi-icon" viewBox="0 0 16 12" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
              <path d="M8 6c2.5 0 4.5 1 5.5 2 .3.3.3.7 0 1-.3.3-.7.3-1 0-.7-.7-2.2-1.5-4.5-1.5S3.7 8.3 3 9c-.3.3-.7.3-1 0-.3-.3-.3-.7 0-1 1-1 3-2 5.5-2z" opacity="0.6" />
              <path d="M8 2.5c3.5 0 6.5 1.5 8 3 .3.3.3.7 0 1-.3.3-.7.3-1 0-1.2-1.2-3.7-2.5-7-2.5S2.2 5.3 1 6.5c-.3.3-.7.3-1 0-.3-.3-.3-.7 0-1 1.5-1.5 4.5-3 8-3z" opacity="0.4" />
            </svg>
 
            <div className="battery-icon">
              <div className="battery-body">
                <div className="battery-level"/>
              </div>
              <div className="battery-cap"/>
            </div>
          </div>
        </div>


        <div className="phone-screen">
          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-spinner"/>
              <p className="loading-text">Loading...</p>
            </div>
          )}

          {hasError && (
            <div className="error-overlay">
              <p className="error-text">Unable to load</p>
            </div>
          )}


          <iframe
            ref={iframeRef}
            key={currentPageData.path}
            src={currentPageData.path}
            className="phone-iframe"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            title="Riz.Net Preview"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
       />

          <div className="page-indicator">
            {currentPageData.label}
          </div>

          <div className="progress-dots">
            {pages.map((_, i) => (
              <div
                key={i}
                className={`progress-dot ${currentPage === i ? "active" : ""}`}
           />
            ))}
          </div>
        </div>

        {/* Home Indicator */}
        <div className="home-indicator"/>
      </div>

 
      <div className="phone-glow"/>
    </div>
  );
}