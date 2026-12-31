
'use client';

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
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

const CONSENT_VERSION = '1.0';

const CONSENT_KEY = 'riznet_consent_v1';

const DEFAULT_CONSENT: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
};

function normalizeConsent(value: unknown): ConsentState | null {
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
    const key = getStorageKey(userId);
    let stored = localStorage.getItem(key);

    if (!stored && !userId) {
      stored = localStorage.getItem(CONSENT_KEY);
    }

    if (!stored) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'consents' in parsed
    ) {
      const record = parsed as {
        version?: unknown;
        consents?: unknown;
      };

      if (record.version !== CONSENT_VERSION) {
        return null;
      }

      return normalizeConsent(record.consents);
    }

    return normalizeConsent(parsed);
  } catch (error) {
    console.warn(
      '[GDPR] Unable to read local consent:',
      error
    );

    return null;
  }
}

function writeLocalConsent(
  consent: ConsentState,
  userId?: string
): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const payload = {
      version: CONSENT_VERSION,
      consents: consent,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(payload)
    );

    return true;
  } catch (error) {
    console.error(
      '[GDPR] Unable to save local consent:',
      error
    );

    return false;
  }
}

function removeLocalConsent(userId?: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.removeItem(getStorageKey(userId));

    if (!userId) {
      localStorage.removeItem(CONSENT_KEY);
    }
  } catch (error) {
    console.warn(
      '[GDPR] Unable to remove local consent:',
      error
    );
  }
}

export function useGdprConsent() {
  const { user } = useAuth();

  const userId = user?.id ?? undefined;

  const supabase = useMemo(
    () => createClient(),
    []
  );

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
          const { data, error } = await supabase
            .from('gdpr_consents')
            .select(
              [
                'id',
                'consent_version',
                'necessary',
                'analytics',
                'marketing',
                'preferences',
                'granted_at',
                'updated_at',
              ].join(',')
            )
            .eq('user_id', userId)
            .is('withdrawn_at', null)
            .order('granted_at', {
              ascending: false,
            })
            .limit(1)
            .maybeSingle();

          if (error) {
            console.warn(
              '[GDPR] Database load failed:',
              error.message
            );
          } else if (data) {
            if (
              data.consent_version === CONSENT_VERSION
            ) {
              loadedConsent = normalizeConsent({
                necessary: data.necessary,
                analytics: data.analytics,
                marketing: data.marketing,
                preferences: data.preferences,
              });
            }
          }

          if (!loadedConsent && error) {
            loadedConsent = readLocalConsent(userId);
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
          '[GDPR] Unexpected consent loading error:',
          error
        );

        if (!active) return;

        const fallback = readLocalConsent(userId);

        if (fallback) {
          setConsent(fallback);
          setHasConsented(true);
        } else {
          setConsent(DEFAULT_CONSENT);
          setHasConsented(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadConsent();

    return () => {
      active = false;
    };
  }, [supabase, userId]);

  
  const saveConsent = useCallback(
    async (
      newConsent: ConsentState
    ): Promise<ConsentSaveResult> => {
      const normalized = normalizeConsent(newConsent);

      if (!normalized) {
        throw new Error(
          '[GDPR] Invalid consent data.'
        );
      }

      const localSaved = writeLocalConsent(
        normalized,
        userId
      );

      setConsent(normalized);
      setHasConsented(true);

      let databaseSaved = false;

      if (userId) {
        try {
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
              '[GDPR] Database consent save failed:',
              error.message
            );
          } else {
            databaseSaved = true;
          }
        } catch (error) {
          console.error(
            '[GDPR] Unexpected database save error:',
            error
          );
        }
      }

      return {
        localSaved,
        databaseSaved,
      };
    },
    [supabase, userId]
  );

  
  const withdrawConsent = useCallback(
    async (): Promise<ConsentSaveResult> => {
      const withdrawn: ConsentState = {
        ...DEFAULT_CONSENT,
      };

      const localSaved = writeLocalConsent(
        withdrawn,
        userId
      );

      setConsent(withdrawn);
      setHasConsented(false);

      let databaseSaved = !userId;

      if (userId) {
        try {
          const { error } = await supabase
            .from('gdpr_consents')
            .update({
              withdrawn_at: new Date().toISOString(),
            })
            .eq('user_id', userId)
            .is('withdrawn_at', null);

          if (error) {
            console.error(
              '[GDPR] Database withdrawal failed:',
              error.message
            );
          } else {
            databaseSaved = true;
          }
        } catch (error) {
          console.error(
            '[GDPR] Unexpected withdrawal error:',
            error
          );
        }
      }

      return {
        localSaved,
        databaseSaved,
      };
    },
    [supabase, userId]
  );

  
  const isAllowed = useCallback(
    (category: ConsentCategory): boolean => {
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
