// hooks/useGdprConsent.ts

'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from './useAuth';

export type ConsentCategory = 'necessary' | 'analytics' | 'marketing' | 'preferences';

export interface ConsentState {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

export interface ConsentRecord {
  id: string;
  consent_version: string;
  granted_at: string;
  updated_at: string;
  consents: ConsentState;
}

const CONSENT_VERSION = '1.0';
const CONSENT_KEY = 'riznet_consent_v1';

export function useGdprConsent() {
  const { user } = useAuth();
  const [consent, setConsent] = useState<ConsentState>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false
  });
  const [hasConsented, setHasConsented] = useState(false);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    async function loadConsent() {
      try {
        if (user) {
          const queryPromise = supabase
            .from('gdpr_consents')
            .select('*')
            .eq('user_id', user.id)
            .is('withdrawn_at', null)
            .order('granted_at', { ascending: false })
            .limit(1)
            .maybeSingle();

          const timeoutPromise = new Promise<null>((_, reject) =>
            setTimeout(() => reject(new Error('Query timeout')), 5000)
          );

          try {
            const { data } = await Promise.race([queryPromise, timeoutPromise]) as any;

            if (data) {
              setConsent({
                necessary: data.necessary,
                analytics: data.analytics,
                marketing: data.marketing,
                preferences: data.preferences
              });
              setHasConsented(true);
            } else {
              if (typeof window !== 'undefined') {
                const stored = localStorage.getItem(CONSENT_KEY);
                if (stored) {
                  const parsed = JSON.parse(stored);
                  setConsent(parsed);
                  setHasConsented(true);
                }
              }
            }
          } catch (dbError) {
            console.warn('[GDPR] Database query failed, using localStorage:', dbError);
            if (typeof window !== 'undefined') {
              const stored = localStorage.getItem(CONSENT_KEY);
              if (stored) {
                setConsent(JSON.parse(stored));
                setHasConsented(true);
              }
            }
          }
        } else {
          if (typeof window !== 'undefined') {
            const stored = localStorage.getItem(CONSENT_KEY);
            if (stored) {
              setConsent(JSON.parse(stored));
              setHasConsented(true);
            }
          }
        }
      } catch (error) {
        console.error('[GDPR] Failed to load consent:', error);
      } finally {
        setLoading(false);
      }
    }

    loadConsent();
  }, [user, supabase]);

  const saveConsent = useCallback(async (newConsent: ConsentState) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(newConsent));
    }

    setConsent(newConsent);
    setHasConsented(true);

    if (user) {
      try {
        const ipHash = await hashIP();

        const insertPromise = supabase.from('gdpr_consents').insert({
          user_id: user.id,
          ip_hash: ipHash,
          user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
          consent_version: CONSENT_VERSION,
          necessary: true,
          analytics: newConsent.analytics,
          marketing: newConsent.marketing,
          preferences: newConsent.preferences,
          explicit_action: true
        });

        const timeoutPromise = new Promise<null>((_, reject) =>
          setTimeout(() => reject(new Error('Insert timeout')), 5000)
        );

        await Promise.race([insertPromise, timeoutPromise]);
      } catch (error) {
        console.warn('[GDPR] Failed to save to database, using localStorage:', error);
      }
    }
  }, [user, supabase]);

  const withdrawConsent = useCallback(async () => {
    if (user) {
      try {
        await supabase
          .from('gdpr_consents')
          .update({ withdrawn_at: new Date().toISOString() })
          .eq('user_id', user.id)
          .is('withdrawn_at', null);
      } catch (error) {
        console.warn('[GDPR] Failed to withdraw from database:', error);
      }
    }

    const withdrawn: ConsentState = {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false
    };

    if (typeof window !== 'undefined') {
      localStorage.removeItem(CONSENT_KEY);
    }
    
    setConsent(withdrawn);
    setHasConsented(false);
  }, [user, supabase]);

  const isAllowed = useCallback((category: ConsentCategory): boolean => {
    return consent[category] ?? false;
  }, [consent]);

  return {
    consent,
    hasConsented,
    loading,
    saveConsent,
    withdrawConsent,
    isAllowed,
    version: CONSENT_VERSION
  };
}

async function hashIP(): Promise<string> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const res = await fetch('https://api.ipify.org?format=json', {
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    const { ip } = await res.json();
    const encoder = new TextEncoder();
    
    const salt = process.env.NEXT_PUBLIC_IP_HASH_SALT || 'riznet-gdpr-salt-2026';
    const data = encoder.encode(ip + salt);
    
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    return 'unknown';
  }
}