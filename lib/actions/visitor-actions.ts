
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

type GeoInfo = {
  isp_name: string | null;
  country: string | null;
  city: string | null;
};

function parseUserAgent(ua: string | null) {
  const value = ua ?? '';

  let browser_name: string | null = null;

  if (/Edg\//i.test(value)) browser_name = 'Microsoft Edge';
  else if (/OPR\//i.test(value)) browser_name = 'Opera';
  else if (/Firefox\//i.test(value)) browser_name = 'Firefox';
  else if (/Chrome\//i.test(value)) browser_name = 'Chrome';
  else if (/Safari\//i.test(value)) browser_name = 'Safari';

  let os_name: string | null = null;

  if (/Windows NT/i.test(value)) os_name = 'Windows';
  else if (/Android/i.test(value)) os_name = 'Android';
  else if (/iPhone|iPad|iPod/i.test(value)) os_name = 'iOS';
  else if (/Mac OS X/i.test(value)) os_name = 'macOS';
  else if (/Linux/i.test(value)) os_name = 'Linux';

  let device_type: string | null = null;

  if (/iPad|Tablet/i.test(value)) device_type = 'Tablet';
  else if (/Mobile|Android|iPhone|iPod/i.test(value)) {
    device_type = 'Mobile';
  } else if (value) {
    device_type = 'Desktop';
  }

  return { device_type, browser_name, os_name };
}

async function getGeoInfo(ip: string | null): Promise<GeoInfo> {
  const empty: GeoInfo = {
    isp_name: null,
    country: null,
    city: null,
  };

  if (
    !ip ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip) ||
    ip === '::1'
  ) {
    return empty;
  }

  try {
    const response = await fetch(
      `https://ipwho.is/${encodeURIComponent(ip)}`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) return empty;

    const data = await response.json();

    if (!data.success) return empty;

    return {
      isp_name: data.connection?.isp ?? null,
      country: data.country ?? null,
      city: data.city ?? null,
    };
  } catch (error) {
    console.error('[Survey] GeoIP lookup failed:', error);
    return empty;
  }
}

async function getVisitorInfo() {
  const requestHeaders = await headers();

  const forwardedFor =
    requestHeaders.get('x-vercel-forwarded-for') ??
    requestHeaders.get('x-forwarded-for');

  const ipAddress =
    forwardedFor?.split(',')[0]?.trim() || null;

  const userAgent = requestHeaders.get('user-agent');
  const device = parseUserAgent(userAgent);
  const geo = await getGeoInfo(ipAddress);

  return {
    ip_address: ipAddress,
    user_agent: userAgent,
    ...device,
    ...geo,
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
