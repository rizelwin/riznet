
'use server';

import 'server-only';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function getSurveyDashboardData() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        message: 'Silakan login terlebih dahulu.',
        responses: [],
        visitors: [],
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (
      profileError ||
      !profile ||
      !['admin', 'super_admin'].includes(profile.role)
    ) {
      return {
        success: false,
        message: 'Anda tidak memiliki akses ke dashboard ini.',
        responses: [],
        visitors: [],
      };
    }

    const admin = createAdminClient();

    const [responsesResult, visitorsResult] = await Promise.all([
      admin
        .from('survey_responses')
        .select(
          'id, created_at, experience, satisfaction, suggestion'
        )
        .order('created_at', { ascending: false })
        .limit(100),

      admin
        .from('visitor_events')
        .select(
          'id, created_at, event_type, ip_address, user_agent, isp_name, country, city, device_type, browser_name, os_name, latitude, longitude, accuracy_m'
        )
        .order('created_at', { ascending: false })
        .limit(100),
    ]);

    if (responsesResult.error || visitorsResult.error) {
      console.error(
        '[Survey Dashboard]',
        responsesResult.error,
        visitorsResult.error
      );

      return {
        success: false,
        message: 'Gagal mengambil data dashboard.',
        responses: [],
        visitors: [],
      };
    }

    return {
      success: true,
      message: 'Data berhasil dimuat.',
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
