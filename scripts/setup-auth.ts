// scripts/setup-auth.ts
import { createClient } from '@supabase/supabase-js';
import * as path from 'path';

const envPath = path.resolve(process.cwd(), '.env.local');

const {
  NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY
} = process.env;

if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error(' Env tidak lengkap! Pastikan .env.local berisi:');
  console.error('  - NEXT_PUBLIC_SUPABASE_URL');
  console.error('  - SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

console.log(` URL: ${NEXT_PUBLIC_SUPABASE_URL}`);
console.log(` Service Role Key: eyJ...${SUPABASE_SERVICE_ROLE_KEY.substring(SUPABASE_SERVICE_ROLE_KEY.length - 4)}`);

const supabase = createClient(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function createAdminUser() {
  const email = 'rizelwinhaner@gmail.com';

  try {
    console.log(` Membuat/memastikan user: ${email}`);

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: {
        full_name: 'Rizelwinhaner',
        role: 'admin'
      }
    });

    if (error) {
  if (error.message.includes('User already registered')) {
    console.log(` User ${email} sudah terdaftar — siap digunakan.`);
    return;
  }
  console.error(' Gagal:', error.message);
  process.exit(1);
}

    console.log(` Admin berhasil dibuat. ID:`, data.user.id);
  } catch (err: any) {
    console.error(' Gagal:', err.message || err);
    process.exit(1);
  }
}

async function main() {
  console.log(' Menjalankan setup auth...');
  await createAdminUser();
  console.log(' Setup selesai.');
}

main();