'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useGdprConsent } from '@/hooks/useGdprConsent';
import { Loader2 } from 'lucide-react';

export function CookieConsent() {
  const { consent, hasConsented, loading, saveConsent } = useGdprConsent();
  const [show, setShow] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (loading) return;
    
    if (!hasConsented) {
      const timer = setTimeout(() => setShow(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [hasConsented, loading]);

  useEffect(() => {
    const handleOpenPreferences = () => {
      setShowPreferences(true);
      setShow(false);
    };

    window.addEventListener('open-cookie-preferences', handleOpenPreferences);
    return () => {
      window.removeEventListener('open-cookie-preferences', handleOpenPreferences);
    };
  }, []);

  const handleAcceptAll = async () => {
    if (isSaving) return;
    setIsSaving(true);
    
    try {
      await saveConsent({
        necessary: true,
        analytics: true,
        marketing: true,
        preferences: true,
      });
      setShow(false);
      setShowPreferences(false);
      

    } catch (error) {
      console.error('[CookieConsent] Failed to save consent:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAcceptNecessary = async () => {
    if (isSaving) return;
    setIsSaving(true);
    
    try {
      await saveConsent({
        necessary: true,
        analytics: false,
        marketing: false,
        preferences: false,
      });
      setShow(false);
      setShowPreferences(false);
    } catch (error) {
      console.error('[CookieConsent] Failed to save consent:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePreferences = async (preferences: {
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
  }) => {
    if (isSaving) return;
    setIsSaving(true);
    
    try {
      await saveConsent({
        necessary: true,
        analytics: preferences.analytics,
        marketing: preferences.marketing,
        preferences: preferences.preferences,
      });
      setShow(false);
      setShowPreferences(false);
    } catch (error) {
      console.error('[CookieConsent] Failed to save preferences:', error);
    } finally {
      setIsSaving(false);
    }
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
        isSaving={isSaving}
      />
    );
  }

  if (!hasConsented && show) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="cookie-banner-professional bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      We value your privacy
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      We use cookies to enhance your browsing experience and analyze traffic. 
                      By clicking &quot;Accept All&quot;, you consent to our use of cookies for marketing and analytics.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                    Essential
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                    Analytics
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                    Marketing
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
                    disabled={isSaving}
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white underline decoration-gray-400 hover:decoration-gray-600 dark:decoration-gray-600 dark:hover:decoration-white underline-offset-4 transition-all disabled:opacity-50"
                  >
                    Customize
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <button
                  onClick={handleAcceptNecessary}
                  disabled={isSaving}
                  className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Necessary Only
                </button>
                <button
                  onClick={handleAcceptAll}
                  disabled={isSaving}
                  className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Accept All Cookies'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

function CookiePreferencesModal({ 
  onSave, 
  onClose,
  existingConsent,
  isSaving = false,
}: { 
  onSave: (prefs: { analytics: boolean; marketing: boolean; preferences: boolean }) => void;
  onClose: () => void;
  existingConsent: {
    necessary: boolean;
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
  } | null;
  isSaving?: boolean;
}) {
  const [analytics, setAnalytics] = useState(existingConsent?.analytics ?? false);
  const [marketing, setMarketing] = useState(existingConsent?.marketing ?? false);
  const [preferences, setPreferences] = useState(existingConsent?.preferences ?? false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose, isSaving]);

  const handleSave = () => {
    if (isSaving) return;
    onSave({ analytics, marketing, preferences });
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={isSaving ? undefined : onClose}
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
              disabled={isSaving}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50"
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
                  These cookies are necessary for the website to function and cannot be switched off.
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
                  These cookies allow us to count visits and traffic sources.
                </p>
              </div>
              <button 
                onClick={() => setAnalytics(!analytics)}
                disabled={isSaving}
                className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${analytics ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'} disabled:opacity-50`}
                aria-label="Toggle analytics cookies"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${analytics ? 'left-6' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-orange-300 dark:hover:border-orange-700 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Marketing Cookies</h4>
                  <span className="px-2 py-0.5 text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 rounded-full">Optional</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  These cookies may be set through our site by our advertising partners (e.g., Google AdSense).
                </p>
              </div>
              <button 
                onClick={() => setMarketing(!marketing)}
                disabled={isSaving}
                className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${marketing ? 'bg-orange-600' : 'bg-gray-300 dark:bg-gray-600'} disabled:opacity-50`}
                aria-label="Toggle marketing cookies"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${marketing ? 'left-6' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-green-300 dark:hover:border-green-700 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">Preference Cookies</h4>
                  <span className="px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 rounded-full">Optional</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  These cookies allow the website to remember choices you make.
                </p>
              </div>
              <button 
                onClick={() => setPreferences(!preferences)}
                disabled={isSaving}
                className={`w-12 h-7 rounded-full transition-colors relative flex-shrink-0 ${preferences ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'} disabled:opacity-50`}
                aria-label="Toggle preference cookies"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${preferences ? 'left-6' : 'left-1'}`}></div>
              </button>
            </div>
          </div>

          <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800 px-6 py-4 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={onClose}
              disabled={isSaving}
              className="px-6 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Preferences'
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}