
'use server';

import 'server-only';

import { headers } from 'next/headers';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';

const CONSENT_VERSION = '2027-01';

const pageViewSchema = z.object({
  consent: z.literal(true),
});

const gpsSchema = z.object({
  consent: z.literal(true),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().min(0).max(100000),
});

async function getVisitorInfo() {
  const requestHeaders = await headers();

  const forwardedFor =
    requestHeaders.get('x-vercel-forwarded-for') ??
    requestHeaders.get('x-forwarded-for');

  const ipAddress =
    forwardedFor?.split(',')[0]?.trim() || null;

  return {
    ip_address: ipAddress,
    user_agent: requestHeaders.get('user-agent'),
  };
}

export async function recordSurveyPageView(input: unknown) {
  const parsed = pageViewSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Persetujuan diperlukan.',
    };
  }

  try {
    const admin = createAdminClient();
    const visitor = await getVisitorInfo();

    const { error } = await admin
      .from('visitor_events')
      .insert({
        event_type: 'page_view',
        page_path: '/survei-riznet',
        ...visitor,
        consent_version: CONSENT_VERSION,
      });

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('[Survey] Page view error:', error);

    return {
      success: false,
      message: 'Gagal mencatat kunjungan.',
    };
  }
}

export async function recordSurveyGps(input: unknown) {
  const parsed = gpsSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Data lokasi tidak valid atau persetujuan belum diberikan.',
    };
  }

  try {
    const admin = createAdminClient();
    const visitor = await getVisitorInfo();

    const { error } = await admin
      .from('visitor_events')
      .insert({
        event_type: 'gps_share',
        page_path: '/survei-riznet',
        ...visitor,
        latitude: parsed.data.latitude,
        longitude: parsed.data.longitude,
        accuracy_m: parsed.data.accuracy,
        consent_version: CONSENT_VERSION,
      });

    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error('[Survey] GPS error:', error);

    return {
      success: false,
      message: 'Gagal menyimpan lokasi.',
    };
  }
}
