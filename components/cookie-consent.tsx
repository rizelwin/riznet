'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';

export function CookieConsent() {
  const [show, setShow] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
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
        const timer = setTimeout(() => setShow(true), 1000);
        return () => clearTimeout(timer);
      }
    } else {
      const timer = setTimeout(() => setShow(true), 1000);
      return () => clearTimeout(timer);
    }


    const handleOpenPreferences = () => {
      setShowPreferences(true);
      setShow(false);
    };

    window.addEventListener('open-cookie-preferences', handleOpenPreferences);
    return () => {
      window.removeEventListener('open-cookie-preferences', handleOpenPreferences);
    };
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
    setShowPreferences(false);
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
    setShowPreferences(false);
  };

  const handleSavePreferences = (preferences: {
    analytics: boolean;
    advertising: boolean;
  }) => {
    const newConsent = {
      necessary: true,
      analytics: preferences.analytics,
      advertising: preferences.advertising,
    };
    localStorage.setItem('riznet_cookie_consent', JSON.stringify(newConsent));
    setConsent(newConsent);
    setShow(false);
    setShowPreferences(false);
  };

  const handleClose = () => {
    setShow(false);
    setShowPreferences(false);
  };

  if (showPreferences) {
    return (
      <CookiePreferencesModal 
        onSave={handleSavePreferences} 
        onClose={handleClose}
        existingConsent={consent}
      />
    );
  }

  if (!consent && show) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="cookie-banner-professional">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="cookie-icon-wrapper">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      We value your privacy
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. 
                      By clicking &quot;Accept All&quot;, you consent to our use of cookies.
                    </p>
                  </div>
                </div>


                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    Essential
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                    Analytics
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                    Advertising
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs">
                  <Link href="/privacy" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white underline decoration-gray-400 hover:decoration-gray-600 dark:decoration-gray-600 dark:hover:decoration-white underline-offset-4 transition-all">
                    Privacy Policy
                  </Link>
                  <Link href="/cookie" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white underline decoration-gray-400 hover:decoration-gray-600 dark:decoration-gray-600 dark:hover:decoration-white underline-offset-4 transition-all">
                    Cookie Policy
                  </Link>
                  <button 
                    onClick={() => setShowPreferences(true)}
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white underline decoration-gray-400 hover:decoration-gray-600 dark:decoration-gray-600 dark:hover:decoration-white underline-offset-4 transition-all"
                  >
                    Customize
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <button
                  onClick={handleAcceptNecessary}
                  className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                >
                  Necessary Only
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transform hover:-translate-y-0.5"
                >
                  Accept All Cookies
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return consent?.advertising ? (
    <Script
      id="adsbygoogle"
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3718715222356798"
      crossOrigin="anonymous"
    />
  ) : null;
}


function CookiePreferencesModal({ 
  onSave, 
  onClose,
  existingConsent
}: { 
  onSave: (prefs: { analytics: boolean; advertising: boolean }) => void;
  onClose: () => void;
  existingConsent: {
    necessary: boolean;
    analytics: boolean;
    advertising: boolean;
  } | null;
}) {
  const [analytics, setAnalytics] = useState(existingConsent?.analytics ?? false);
  const [advertising, setAdvertising] = useState(existingConsent?.advertising ?? false);


  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    onSave({ analytics, advertising });
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />


      <div 
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-prefs-title"
      >
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in pointer-events-auto relative">
          

          <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 id="cookie-prefs-title" className="text-xl font-bold text-gray-900 dark:text-white">
                  Cookie Preferences
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Customize your cookie settings</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>


          <div className="p-6 space-y-6">
            <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Essential Cookies</h4>
                  <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded-full">Required</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you such as setting your privacy preferences, logging in, or filling in forms.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-6 bg-green-500 rounded-full relative cursor-not-allowed opacity-75">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-purple-300 dark:hover:border-purple-700 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Analytics Cookies</h4>
                  <span className="px-2 py-0.5 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 rounded-full">Optional</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site.
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Provider: Vercel Analytics (anonymous, non-personalized)
                </p>
              </div>
              <button 
                onClick={() => setAnalytics(!analytics)}
                className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${analytics ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                aria-label="Toggle analytics cookies"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${analytics ? 'left-6' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-orange-300 dark:hover:border-orange-700 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Advertising Cookies</h4>
                  <span className="px-2 py-0.5 text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 rounded-full">Optional</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  These cookies may be set through our site by our advertising partners (Google AdSense).
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                  Provider: Google AdSense (personalized ads)
                </p>
              </div>
              <button 
                onClick={() => setAdvertising(!advertising)}
                className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${advertising ? 'bg-orange-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                aria-label="Toggle advertising cookies"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${advertising ? 'left-6' : 'left-1'}`}></div>
              </button>
            </div>
          </div>

 
          <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800 px-6 py-4 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </>
  );
}