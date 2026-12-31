
'use client';

import {
  useState,
  useEffect,
  useCallback,
} from 'react';

import { createClient } from '@/lib/supabase/client';
import { useAuth } from './useAuth';

export type ConsentCategory =
  | 'necessary'
  | 'analytics'
  | 'marketing'
  | 'preferences';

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

export interface ConsentSaveResult {
  localSaved: boolean;
  databaseSaved: boolean;
}

interface GdprConsentRow {
  id: string;
  user_id: string | null;
  consent_version: string;
  necessary: boolean | null;
  analytics: boolean | null;
  marketing: boolean | null;
  preferences: boolean | null;
  granted_at: string | null;
  updated_at: string | null;
  withdrawn_at: string | null;
}

interface LocalConsentRecord {
  version: string;
  consents: ConsentState;
  updatedAt: string;
  withdrawn: boolean;
}

const CONSENT_VERSION = '1.0';
const CONSENT_KEY = 'riznet_consent_v1';

const DEFAULT_CONSENT: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
};


function getBrowserSupabase() {
  if (typeof window === 'undefined') {
    throw new Error(
      '[GDPR] Supabase client is only available in browser.'
    );
  }

  return createClient();
}

function normalizeConsent(
  value: unknown
): ConsentState | null {
  if (
    typeof value !== 'object' ||
    value === null
  ) {
    return null;
  }

  const data = value as Record<string, unknown>;

  if (
    typeof data.analytics !== 'boolean' ||
    typeof data.marketing !== 'boolean' ||
    typeof data.preferences !== 'boolean'
  ) {
    return null;
  }

  return {
    necessary: true,
    analytics: data.analytics,
    marketing: data.marketing,
    preferences: data.preferences,
  };
}

function getStorageKey(userId?: string): string {
  return userId
    ? `${CONSENT_KEY}:user:${userId}`
    : `${CONSENT_KEY}:anonymous`;
}

function readLocalConsent(
  userId?: string
): ConsentState | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    let stored = localStorage.getItem(
      getStorageKey(userId)
    );

    if (!stored && !userId) {
      stored = localStorage.getItem(CONSENT_KEY);
    }

    if (!stored) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);

    if (
      typeof parsed !== 'object' ||
      parsed === null
    ) {
      return null;
    }

    const record =
      parsed as Partial<LocalConsentRecord>;

    if (
      record.version !== CONSENT_VERSION ||
      record.withdrawn === true
    ) {
      return null;
    }

    return normalizeConsent(record.consents);
  } catch (error) {
    console.warn(
      '[GDPR] Local consent read failed:',
      error
    );

    return null;
  }
}

function writeLocalConsent(
  consent: ConsentState,
  userId?: string,
  withdrawn = false
): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const payload: LocalConsentRecord = {
      version: CONSENT_VERSION,
      consents: consent,
      updatedAt: new Date().toISOString(),
      withdrawn,
    };

    localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(payload)
    );

    return true;
  } catch (error) {
    console.error(
      '[GDPR] Local consent save failed:',
      error
    );

    return false;
  }
}

export function useGdprConsent() {
  const { user } = useAuth();
  const userId = user?.id ?? undefined;

  const [consent, setConsent] =
    useState<ConsentState>(DEFAULT_CONSENT);

  const [hasConsented, setHasConsented] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  
  useEffect(() => {
    let active = true;

    async function loadConsent() {
      setLoading(true);

      try {
        let loadedConsent: ConsentState | null = null;

        if (userId) {
          try {
            const supabase = getBrowserSupabase();

            const { data, error } = await supabase
              .from('gdpr_consents')
              .select(
                'id, user_id, consent_version, necessary, analytics, marketing, preferences, granted_at, updated_at, withdrawn_at'
              )
              .eq('user_id', userId)
              .is('withdrawn_at', null)
              .order('granted_at', {
                ascending: false,
              })
              .limit(1)
              .maybeSingle();

            if (error) {
              console.error(
                '[GDPR] Database load failed:',
                error.message
              );

              loadedConsent =
                readLocalConsent(userId);
            } else if (data) {
              const row =
                data as unknown as GdprConsentRow;

              if (
                row.consent_version ===
                CONSENT_VERSION
              ) {
                loadedConsent =
                  normalizeConsent({
                    analytics: row.analytics,
                    marketing: row.marketing,
                    preferences: row.preferences,
                  });
              }
            }
          } catch (error) {
            console.error(
              '[GDPR] Database initialization failed:',
              error
            );

            loadedConsent =
              readLocalConsent(userId);
          }
        } else {
          loadedConsent = readLocalConsent();
        }

        if (!active) return;

        if (loadedConsent) {
          setConsent(loadedConsent);
          setHasConsented(true);
        } else {
          setConsent(DEFAULT_CONSENT);
          setHasConsented(false);
        }
      } catch (error) {
        console.error(
          '[GDPR] Consent loading failed:',
          error
        );

        if (!active) return;

        const fallback =
          readLocalConsent(userId);

        setConsent(fallback ?? DEFAULT_CONSENT);
        setHasConsented(Boolean(fallback));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadConsent();

    return () => {
      active = false;
    };
  }, [userId]);

  
  const saveConsent = useCallback(
    async (
      newConsent: ConsentState
    ): Promise<ConsentSaveResult> => {
      const normalized =
        normalizeConsent(newConsent);

      if (!normalized) {
        throw new Error(
          '[GDPR] Invalid consent data.'
        );
      }

      const localSaved = writeLocalConsent(
        normalized,
        userId
      );

      let databaseSaved = false;

      if (userId) {
        try {
          const supabase = getBrowserSupabase();

          const { error } = await supabase
            .from('gdpr_consents')
            .insert({
              user_id: userId,
              consent_version: CONSENT_VERSION,
              necessary: true,
              analytics: normalized.analytics,
              marketing: normalized.marketing,
              preferences: normalized.preferences,
              explicit_action: true,
            });

          if (error) {
            console.error(
              '[GDPR] Consent insert failed:',
              error.message
            );
          } else {
            databaseSaved = true;
          }
        } catch (error) {
          console.error(
            '[GDPR] Consent insert exception:',
            error
          );
        }
      }

      if (localSaved || databaseSaved) {
        setConsent(normalized);
        setHasConsented(true);
      }

      return {
        localSaved,
        databaseSaved,
      };
    },
    [userId]
  );


  const withdrawConsent = useCallback(
    async (): Promise<ConsentSaveResult> => {
      const withdrawn: ConsentState = {
        ...DEFAULT_CONSENT,
      };

      const localSaved = writeLocalConsent(
        withdrawn,
        userId,
        true
      );

      let databaseSaved = false;

      if (userId) {
        try {
          const supabase = getBrowserSupabase();

          const { error } = await supabase
            .from('gdpr_consents')
            .update({
              withdrawn_at: new Date().toISOString(),
            })
            .eq('user_id', userId)
            .is('withdrawn_at', null);

          if (error) {
            console.error(
              '[GDPR] Consent withdrawal failed:',
              error.message
            );
          } else {
            databaseSaved = true;
          }
        } catch (error) {
          console.error(
            '[GDPR] Withdrawal exception:',
            error
          );
        }
      }

      if (localSaved || databaseSaved) {
        setConsent(withdrawn);
        setHasConsented(false);
      }

      return {
        localSaved,
        databaseSaved,
      };
    },
    [userId]
  );

  
  const isAllowed = useCallback(
    (
      category: ConsentCategory
    ): boolean => {
      if (category === 'necessary') {
        return true;
      }

      if (loading || !hasConsented) {
        return false;
      }

      return consent[category] === true;
    },
    [consent, hasConsented, loading]
  );

  return {
    consent,
    hasConsented,
    loading,
    saveConsent,
    withdrawConsent,
    isAllowed,
    version: CONSENT_VERSION,
  };
}
