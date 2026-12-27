# setup-riznet.ps1
# ── Otomatis setup Next.js 14 + Supabase + shadcn/ui untuk RizNet (Windows)
# ── Jalankan di PowerShell sebagai Admin

Write-Host "🔧 RizNet Project Setup — Windows Edition" -ForegroundColor Cyan
Write-Host "📍 Folder: $(Get-Location)" -ForegroundColor Gray

# 1. Pastikan pnpm tersedia
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host "⚠️  pnpm belum terdeteksi. Install dulu via:" -ForegroundColor Yellow
    Write-Host "   winget install pnpm" -ForegroundColor Green
    exit 1
}

# 2. Bersihkan cache & node_modules (jika ada)
Write-Host "🧹 Membersihkan cache lama..." -ForegroundColor Gray
Remove-Item -Recurse -Force node_modules, .next, package-lock.json, pnpm-lock.yaml -ErrorAction SilentlyContinue

# 3. Buat package.json minimal (tanpa conflict)
Write-Host "📦 Membuat package.json stabil..." -ForegroundColor Cyan
@'
{
  "name": "riznet-official",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.45.3",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "lucide-react": "^0.450.0",
    "next": "14.2.15",
    "next-themes": "^0.3.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "sonner": "^1.5.0",
    "tailwind-merge": "^2.5.4"
  },
  "devDependencies": {
    "@types/node": "20",
    "@types/react": "18",
    "@types/react-dom": "18",
    "autoprefixer": "^10.4.20",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.15",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "5.5.4"
  }
}
'@ | Out-File -FilePath "package.json" -Encoding UTF8

# 4. Install dengan pnpm (cepat & tanpa ERESOLVE)
Write-Host "📥 Menginstall dependencies dengan pnpm..." -ForegroundColor Green
pnpm install

# 5. Init Tailwind & shadcn/ui
Write-Host "🎨 Menyiapkan Tailwind CSS..." -ForegroundColor Cyan
npx tailwindcss init -p

# Buat tailwind.config.ts
@'
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563eb",   // biru teknis RizNet
          orange: "#f97316", // aksen servis cepat
        }
      }
    },
  },
  plugins: [],
};
export default config;
'@ | Out-File -FilePath "tailwind.config.ts" -Encoding UTF8

# Buat postcss.config.mjs
@'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
'@ | Out-File -FilePath "postcss.config.mjs" -Encoding UTF8

# 6. Setup shadcn/ui (otomatis tanpa interaksi)
Write-Host "🧩 Menginstall shadcn/ui components..." -ForegroundColor Magenta
npx shadcn-ui@latest init --yes

# Tambah komponen yang sering dipakai di RizNet
$components = @("button", "card", "input", "label", "toast", "toaster", "sonner", "navbar", "footer")
foreach ($comp in $components) {
    try {
        npx shadcn-ui@latest add $comp --yes 2>$null
    } catch {
        Write-Host "   ⚠️  Skip $comp (sudah ada atau tidak tersedia)" -ForegroundColor DarkYellow
    }
}

# 7. Buat .env.local contoh
Write-Host "🔐 Membuat .env.local contoh..." -ForegroundColor Cyan
@'
NEXT_PUBLIC_SUPABASE_URL=https://naokscpvlzwuoonlkaeu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5hb2tzY3B2bHp3dW9vbmxrYWV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NTg4ODgsImV4cCI6MjA4MjMzNDg4OH0.-07MI5LUi_bkvFbD4CfJQets96ytrZpb-UrgTzlDM0s
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5hb2tzY3B2bHp3dW9vbmxrYWV1Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Njc1ODg4OCwiZXhwIjoyMDgyMzM0ODg4fQ.8uNtoo6I9tS6bv7ymLdZ5PyBZpFRQqI3GBjaJg9I1_E

# Port (opsional)
PORT=3000
'@ | Out-File -FilePath ".env.local" -Encoding UTF8

# 8. Fix Windows path issue (opsional tapi recommended)
Write-Host "⚙️  Menyesuaikan konfigurasi untuk Windows..." -ForegroundColor Gray
# Pastikan next.config.mjs aman di Windows
if (-not (Test-Path "next.config.mjs")) {
    @'
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // jika static export — hapus jika pakai SSR/API
  experimental: {
    // Turbopack untuk dev (opsional)
    // turbopack: true,
  },
  // Fix path Windows di build
  webpack: (config) => {
    config.resolve.symlinks = false;
    return config;
  },
};

export default nextConfig;
'@ | Out-File -FilePath "next.config.mjs" -Encoding UTF8
}

# Selesai
Write-Host ""
Write-Host "✅ Setup selesai!" -ForegroundColor Green
Write-Host "➡️  Jalankan:" -ForegroundColor White
Write-Host "   pnpm dev" -ForegroundColor Yellow
Write-Host ""
Write-Host "📝 Catatan:" -ForegroundColor Cyan
Write-Host "   - Isi .env.local dengan Supabase credentials" -ForegroundColor Gray
Write-Host "   - Folder proyek sebaiknya: C:\riznet (hindari Downloads & spasi)" -ForegroundColor Gray