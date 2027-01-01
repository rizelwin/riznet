
'use server';

import 'server-only';

import { headers } from 'next/headers';
import { z } from 'zod';
import { createAdminClient } from '@/lib/supabase/admin';

const CONSENT_VERSION = '2027-01';

const surveySchema = z.object({
  consent: z.literal(true),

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
      message: 'Jawaban tidak valid. Periksa kembali formulir survei.',
    };
  }

  try {
    const requestHeaders = await headers();
    const origin = requestHeaders.get('origin');

    if (origin) {
      const allowedOrigins = [
        'https://riznetofficial.com',
        'https://www.riznetofficial.com',
      ];

      if (!allowedOrigins.includes(origin)) {
        return {
          success: false,
          message: 'Permintaan tidak diizinkan.',
        };
      }
    }

    const admin = createAdminClient();

    const { error } = await admin
      .from('survey_responses')
      .insert({
        experience: parsed.data.experience,
        satisfaction: parsed.data.satisfaction,
        suggestion: parsed.data.suggestion || null,
        consent_version: CONSENT_VERSION,
      });

    if (error) {
      console.error('[Survey] Save response error:', error);

      return {
        success: false,
        message: 'Jawaban belum berhasil disimpan. Silakan coba lagi.',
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
