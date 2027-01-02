
'use server';

import 'server-only';

import { createAdminClient } from '@/lib/supabase/admin';

export type SurveyDashboardResponse = {
  id: string;
  experience: string;
  satisfaction: string;
  suggestion: string | null;
  consent_version: string | null;
  created_at: string;
};

export type SurveyDashboardVisitor = {
  id: string;
  event_type: string;
  page_path: string | null;
  ip_address: string | null;
  user_agent: string | null;

  isp_name: string | null;
  country: string | null;
  city: string | null;

  device_type: string | null;
  browser_name: string | null;
  os_name: string | null;

  latitude: number | null;
  longitude: number | null;
  accuracy_m: number | null;

  consent_version: string | null;
  created_at: string;
};

export type SurveyDashboardResult = {
  success: boolean;
  message: string;
  responses: SurveyDashboardResponse[];
  visitors: SurveyDashboardVisitor[];
};

export async function getSurveyDashboardData(): Promise<SurveyDashboardResult> {
  try {
    const admin = createAdminClient();

    const [responsesResult, visitorsResult] = await Promise.all([
      admin
        .from('survey_responses')
        .select(
          `
            id,
            experience,
            satisfaction,
            suggestion,
            consent_version,
            created_at
          `
        )
        .order('created_at', { ascending: false })
        .limit(100),

      admin
        .from('visitor_events')
        .select(
          `
            id,
            event_type,
            page_path,
            ip_address,
            user_agent,
            isp_name,
            country,
            city,
            device_type,
            browser_name,
            os_name,
            latitude,
            longitude,
            accuracy_m,
            consent_version,
            created_at
          `
        )
        .order('created_at', { ascending: false })
        .limit(100),
    ]);

    if (responsesResult.error || visitorsResult.error) {
      console.error('[Survey Dashboard]', {
        responsesError: responsesResult.error,
        visitorsError: visitorsResult.error,
      });

      return {
        success: false,
        message: 'Gagal mengambil data dashboard.',
        responses: [],
        visitors: [],
      };
    }

    return {
      success: true,
      message: 'Data dashboard berhasil dimuat.',
      responses: responsesResult.data ?? [],
      visitors: visitorsResult.data ?? [],
    };
  } catch (error) {
    console.error('[Survey Dashboard Error]', error);

    return {
      success: false,
      message: 'Terjadi kesalahan pada server.',
      responses: [],
      visitors: [],
    };
  }
}
