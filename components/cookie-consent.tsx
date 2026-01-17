// components/cookie-consent.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

export function CookieConsent() {
  const [show, setShow] = useState(false);
  const [consent, setConsent] = useState<{
    necessary: boolean;
    analytics: boolean;
    advertising: boolean;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const saved = localStorage.getItem('riznet_cookie_consent');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setConsent(parsed);
      } catch {
        const timer = setTimeout(() => setShow(true), 1500);
        return () => clearTimeout(timer);
      }
    } else {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const newConsent = {
      necessary: true,
      analytics: true,
      advertising: true,
    };
    localStorage.setItem('riznet_cookie_consent', JSON.stringify(newConsent));
    setConsent(newConsent);
    setShow(false);
  };

  const handleAcceptNecessary = () => {
    const newConsent = {
      necessary: true,
      analytics: false,
      advertising: false,
    };
    localStorage.setItem('riznet_cookie_consent', JSON.stringify(newConsent));
    setConsent(newConsent);
    setShow(false);
  };

  if (!show && consent !== null) return null;

  if (!consent) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-700 bg-gray-900/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 md:flex-row">
          <div className="max-w-2xl text-white">
            <p className="text-sm font-medium">
              <strong>Riz.Net</strong> uses cookies to:
            </p>
            <ul className="ml-4 mt-1 list-inside list-disc space-y-1 text-xs text-gray-300">
              <li>Provide essential site functionality (strictly necessary)</li>
              <li>Analyze site performance (<code>Vercel Analytics</code>)</li>
              <li>Show relevant advertisements (<code>Google AdSense</code>)</li>
            </ul>
            <p className="mt-2 text-xs opacity-80">
              Your data is never sold. Learn more in our{' '}
              <Link href="/privacy" className="underline hover:text-blue-300">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/cookie" className="underline hover:text-blue-300">
                Cookie Policy
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={handleAcceptNecessary}
              className="rounded-md bg-gray-700 px-4 py-2 text-sm text-white transition-colors hover:bg-gray-600"
            >
              Necessary Only
            </button>
            <button
              onClick={handleAcceptAll}
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    );
  }


  return consent.advertising ? (
    <Script
      id="adsbygoogle"
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3718715222356798"
      crossOrigin="anonymous"
      onLoad={() => {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {
          console.warn('AdSense push failed:', e);
        }
      }}
    />
  ) : null;
}