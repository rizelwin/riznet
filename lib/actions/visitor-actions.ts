
'use server';

import { createClient } from '@/lib/supabase/server';
import { headers } from 'next/headers';
import { z } from 'zod';

const CONSENT_VERSION = '2027-01';

const gpsSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().min(0).max(100000),
  consent: z.literal(true),
});

const consentSchema = z.object({
  consent: z.literal(true),
});

async function getRequestInfo() {
  const headerStore = await headers();

  const forwarded =
    headerStore.get('x-vercel-forwarded-for') ??
    headerStore.get('x-forwarded-for');

  const ip = forwarded?.split(',')[0]?.trim() ?? null;
  const userAgent = headerStore.get('user-agent');

  return {
    ip_address: ip,
    user_agent: userAgent,
  };
}

export async function recordSurveyPageView(input: {
  consent: boolean;
}) {
  const parsed = consentSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Persetujuan diperlukan sebelum data dicatat.',
    };
  }

  try {
    const supabase = await createClient();
    const requestInfo = await getRequestInfo();

    const { error } = await supabase
      .from('visitor_events')
      .insert({
        event_type: 'page_view',
        page_path: '/survei-riznet',
        ...requestInfo,
        consent_version: CONSENT_VERSION,
      });

    if (error) {
      console.error('Survey page view error:', error.message);
      return {
        success: false,
        message: 'Gagal menyimpan data kunjungan.',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Survey page view error:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan saat menyimpan kunjungan.',
    };
  }
}

export async function recordSurveyGps(input: {
  latitude: number;
  longitude: number;
  accuracy: number;
  consent: boolean;
}) {
  const parsed = gpsSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Data lokasi tidak valid atau persetujuan belum diberikan.',
    };
  }

  try {
    const supabase = await createClient();
    const requestInfo = await getRequestInfo();

    const { error } = await supabase
      .from('visitor_events')
      .insert({
        event_type: 'gps_share',
        page_path: '/survei-riznet',
        ...requestInfo,
        latitude: parsed.data.latitude,
        longitude: parsed.data.longitude,
        accuracy_m: parsed.data.accuracy,
        consent_version: CONSENT_VERSION,
      });

    if (error) {
      console.error('Survey GPS error:', error.message);
      return {
        success: false,
        message: 'Gagal menyimpan lokasi.',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Survey GPS error:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan saat menyimpan lokasi.',
    };
  }
}
