// scripts/validate-env.t
import * as path from 'path';


const { 
  NEXT_PUBLIC_SUPABASE_URL, 
  NEXT_PUBLIC_SUPABASE_ANON_KEY, 
  SUPABASE_SERVICE_ROLE_KEY 
} = process.env;

console.log(' Validasi .env.local:');
let valid = true;

if (!NEXT_PUBLIC_SUPABASE_URL) {
  console.error(' NEXT_PUBLIC_SUPABASE_URL: kosong');
  valid = false;
} else if (!NEXT_PUBLIC_SUPABASE_URL.startsWith('https://') || !NEXT_PUBLIC_SUPABASE_URL.includes('.supabase.co')) {
  console.error(' NEXT_PUBLIC_SUPABASE_URL: format salah');
  valid = false;
}

['NEXT_PUBLIC_SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY'].forEach(key => {
  const val = process.env[key];
  if (!val) {
    console.error(` ${key}: kosong`);
    valid = false;
  } else if (!val.startsWith('eyJ') || (val.match(/\./g) || []).length !== 2) {
    console.error(` ${key}: format JWT salah (harus xxx.yyy.zzz)`);
    console.log(`   Contoh: eyJ...eyJ...XXXXX`);
    valid = false;
  } else {
    console.log(` ${key}: valid (panjang ${val.length})`);
  }
});

if (valid) {
  console.log('\n Semua env valid! Jalankan: npm run setup:auth');
} else {
  console.log('\n Perbaiki env di .env.local, lalu coba lagi.');
  process.exit(1);
}