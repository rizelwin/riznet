
'use server';

import 'server-only';

import { randomBytes } from 'node:crypto';
import { headers } from 'next/headers';
import { z } from 'zod';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

const CONSENT_VERSION = '2027-01';

 const rewardSchema = z.object({
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().max(2000).default(''),
  reward_type: z.string().trim().min(2).max(80),

  image_url: z.string().url().optional().or(z.literal('')),
  file_path: z.string().max(500).optional().or(z.literal('')),

  brand: z.string().max(100).optional().default(''),
  platform: z.string().max(100).optional().default(''),
  region: z.string().max(100).optional().default(''),
  denomination: z.string().max(100).optional().default(''),

  redemption_instructions: z.string().max(2000).optional().default(''),

  quantity: z.number().int().min(0).max(100000),
  is_active: z.boolean().default(false),

  starts_at: z.string().datetime().nullable().optional(),
  ends_at: z.string().datetime().nullable().optional(),
});
  image_url: z.string().url().optional().or(z.literal('')),
  file_path: z.string().max(500).optional().or(z.literal('')),
  quantity: z.number().int().min(0).max(100000),
  is_active: z.boolean().default(false),
  starts_at: z.string().datetime().nullable().optional(),
  ends_at: z.string().datetime().nullable().optional(),
});

const registrationSchema = z.object({
  participant_name: z.string().trim().min(2).max(100),
  contact: z.string().trim().min(5).max(150),
  consent: z.literal(true),
});

const codeSchema = z.object({
  reward_id: z.string().uuid(),
  codes: z.array(
    z.string().trim().min(3).max(250)
  ).min(1).max(500),
});

async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('Silakan login terlebih dahulu.');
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
    throw new Error('Akses admin tidak diizinkan.');
  }

  return createAdminClient();
}

async function checkOrigin() {
  const requestHeaders = await headers();
  const origin = requestHeaders.get('origin');

  if (!origin) return false;

  return [
    'https://riznetofficial.com',
    'https://www.riznetofficial.com',
  ].includes(origin);
}

function getCurrentPeriod() {
  const now = new Date();

  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)
  ).toISOString().slice(0, 10);
}

export async function registerRewardEntry(input: unknown) {
  const parsed = registrationSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Data pendaftaran tidak valid.',
    };
  }

  if (!(await checkOrigin())) {
    return {
      success: false,
      message: 'Permintaan tidak diizinkan.',
    };
  }

  try {
    const admin = createAdminClient();
    const period = getCurrentPeriod();

    for (let attempt = 0; attempt < 5; attempt++) {
      const suffix = randomBytes(4)
        .toString('hex')
        .toUpperCase();

      const ticketCode = `RZN-${period.slice(0, 7).replace('-', '')}-${suffix}`;

      const { data, error } = await admin
        .from('reward_entries')
        .insert({
          ticket_code: ticketCode,
          participant_name: parsed.data.participant_name,
          contact: parsed.data.contact,
          month_period: period,
          status: 'active',
        })
        .select('ticket_code')
        .single();

      if (!error && data) {
        return {
          success: true,
          ticket_code: data.ticket_code,
          message: 'Pendaftaran tiket berhasil.',
        };
      }

      if (error?.code !== '23505') {
        console.error('[Rewards] Registration error:', error);
        break;
      }
    }

    return {
      success: false,
      message: 'Tiket belum berhasil dibuat. Silakan coba lagi.',
    };
  } catch (error) {
    console.error('[Rewards] Registration error:', error);

    return {
      success: false,
      message: 'Terjadi kesalahan saat mendaftar.',
    };
  }
}

export async function getRewardItems() {
  try {
    const admin = await requireAdmin();

    const { data, error } = await admin
      .from('reward_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('[Rewards] Get items:', error);

    return {
      success: false,
      message: 'Tidak dapat mengambil daftar hadiah.',
    };
  }
}

export async function createRewardItem(input: unknown) {
  const parsed = rewardSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, message: 'Data hadiah tidak valid.' };
  }

  try {
    const admin = await requireAdmin();

    const { error } = await admin
      .from('reward_items')
      .insert(parsed.data);

    if (error) throw error;

    return { success: true, message: 'Hadiah berhasil ditambahkan.' };
  } catch (error) {
    console.error('[Rewards] Create item:', error);

    return {
      success: false,
      message: 'Gagal menambahkan hadiah.',
    };
  }
}

export async function updateRewardItem(
  id: string,
  input: unknown
) {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, message: 'ID hadiah tidak valid.' };
  }

  const parsed = rewardSchema.safeParse(input);

  if (!parsed.success) {
    return { success: false, message: 'Data hadiah tidak valid.' };
  }

  try {
    const admin = await requireAdmin();

    const { error } = await admin
      .from('reward_items')
      .update({
        ...parsed.data,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) throw error;

    return { success: true, message: 'Hadiah berhasil diperbarui.' };
  } catch (error) {
    console.error('[Rewards] Update item:', error);

    return {
      success: false,
      message: 'Gagal memperbarui hadiah.',
    };
  }
}

export async function deleteRewardItem(id: string) {
  if (!z.string().uuid().safeParse(id).success) {
    return { success: false, message: 'ID hadiah tidak valid.' };
  }

  try {
    const admin = await requireAdmin();

    const { error } = await admin
      .from('reward_items')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return { success: true, message: 'Hadiah berhasil dihapus.' };
  } catch (error) {
    console.error('[Rewards] Delete item:', error);

    return {
      success: false,
      message: 'Gagal menghapus hadiah.',
    };
  }
}

export async function addRewardCodes(input: unknown) {
  const parsed = codeSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Data kode redeem tidak valid.',
    };
  }

  try {
    const admin = await requireAdmin();

    const uniqueCodes = [...new Set(parsed.data.codes)];

    const { data: reward, error: rewardError } = await admin
      .from('reward_items')
      .select('id')
      .eq('id', parsed.data.reward_id)
      .single();

    if (rewardError || !reward) {
      return {
        success: false,
        message: 'Hadiah tidak ditemukan.',
      };
    }

    const rows = uniqueCodes.map((code) => ({
      reward_id: parsed.data.reward_id,
      redeem_code: code,
      status: 'available' as const,
    }));

    const { error } = await admin
      .from('reward_codes')
      .insert(rows);

    if (error) throw error;

    return {
      success: true,
      message: `${rows.length} kode redeem berhasil ditambahkan.`,
    };
  } catch (error) {
    console.error('[Rewards] Add codes:', error);

    return {
      success: false,
      message: 'Gagal menambahkan kode. Periksa kemungkinan kode duplikat.',
    };
  }
}

export async function getRewardCodeInventory(rewardId: string) {
  if (!z.string().uuid().safeParse(rewardId).success) {
    return { success: false, message: 'ID hadiah tidak valid.' };
  }

  try {
    const admin = await requireAdmin();

    const { data, error } = await admin
      .from('reward_codes')
      .select('id, reward_id, status, expires_at, created_at')
      .eq('reward_id', rewardId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return { success: true, data };
  } catch (error) {
    console.error('[Rewards] Code inventory:', error);

    return {
      success: false,
      message: 'Gagal mengambil inventaris kode.',
    };
  }
}
