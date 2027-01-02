
'use server';

import 'server-only';

import { headers } from 'next/headers';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';

const NOTICE_VERSION = '2027-01';

const surveySchema = z.object({
  experience: z.enum([
    'sangat_baik',
    'baik',
    'cukup',
    'kurang',
  ]),
  satisfaction: z.enum([
    'sangat_puas',
    'puas',
    'netral',
    'tidak_puas',
  ]),
  suggestion: z.string().trim().max(2000).default(''),
});

export async function submitSurvey(input: unknown) {
  const parsed = surveySchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Jawaban survei tidak valid.',
    };
  }

  try {
    const requestHeaders = await headers();
    const origin = requestHeaders.get('origin');

    const allowedOrigins = [
      'https://riznetofficial.com',
      'https://www.riznetofficial.com',
    ];

    if (origin && !allowedOrigins.includes(origin)) {
      return {
        success: false,
        message: 'Permintaan tidak diizinkan.',
      };
    }

    const admin = createAdminClient();

    const { error } = await admin
      .from('survey_responses')
      .insert({
        experience: parsed.data.experience,
        satisfaction: parsed.data.satisfaction,
        suggestion: parsed.data.suggestion || null,

        // Legacy database field: stores the displayed
        // privacy notice version, not a consent assertion.
        consent_version: NOTICE_VERSION,
      });

    if (error) {
      console.error('[Survey] Save error:', error);

      return {
        success: false,
        message: 'Jawaban belum berhasil disimpan.',
      };
    }

    return {
      success: true,
      message: 'Terima kasih. Jawaban survei berhasil dikirim.',
    };
  } catch (error) {
    console.error('[Survey] Submit error:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan pada server.',
    };
  }
}
