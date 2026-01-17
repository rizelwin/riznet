// app/sitemap/page.tsx
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";


const BASE_URL = "https://riznet-official.vercel.app";

export const metadata: Metadata = {
  title: " Peta Situs — Riz.Net Official",
  description:
    "Daftar lengkap halaman dan artikel teknis Riz.Net: servis HP, laptop, PC, tips teknologi, update terkini — semua dalam satu tempat.",
  openGraph:{
    type: "website",
    locale: "id-ID",
    siteName: "Riz.Net Official",
    title: " Peta Situs — Riz.Net Official",
    description:
      "Temukan semua halaman, layanan, dan artikel teknis Riz.Net dalam satu daftar terstruktur.",
    url: `${BASE_URL}/sitemap`,
    images: [
      {
        url: `${BASE_URL}/og/homepage-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Peta Situs — Riz.Net Official",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: `${BASE_URL}/sitemap`,
    languages: {
      "id-ID": `${BASE_URL}/sitemap`,
    },
  },
};


const networkArticles =[
  "7-fitur-tersembunyi-windows-11-perbaiki-jaringan",
  "aplikasi-terblokir-firewall-windows-izinkan",
  "aplikasi-tidak-bisa-akses-internet-wifi-normal",
  "cara-gunakan-network-reset-windows-aman",
  "cara-perbaiki-driver-wifi-hilang-windows",
  "deteksi-wifi-diblokir-isp-router-solusi",
  "dns-tidak-merespons-ganti-google-cloudflare",
  "hp-bisa-hotspot-tapi-laptop-tidak-nyambung",
  "hp-terhubung-wifi-tapi-tidak-bisa-internet",
  "ip-address-tidak-valid-windows-perbaikan",
  "masalah-wifi-hp-samsung-xiaomi-iphone-per-merek",
  "powershell-diagnosa-masalah-wifi-pemula",
  "wifi-terhubung-tapi-tidak-ada-internet-windows",
];

const hpArticles =[
  "bersihkan-cache-aplikasi-rusak-error-jaringan",
  "cara-agar-penyimpanan-hp-tidak-cepat-penuh",
  "cara-atasi-hp-nge-lag-saat-main-game",
  "cara-bersihkan-ram-hp-agar-tidak-lemot",
  "cara-hemat-baterai-hp-tahan-seharian",
  "cara-meningkatkan-sinyal-hp-tips-praktis",
  "cara-merawat-hp-awet-dan-tidak-mudah-rusak",
  "hp-cepat-panas-saat-pakai-hotspot-solusi",
  "masalah-roaming-jaringan-hp-stabilkan-sinyal",
  "penyimpanan-penuh-bikin-error-jaringan-hp",
  "penyebab-hp-restart-sendiri-dan-solusinya",
  "whatsapp-instagram-tidak-bisa-terbuka-solusi",
];

const pcArticles =[
  "cara-atasi-laptop-cepat-panas-overheating",
  "cara-backup-data-sebelum-servis-hp-laptop",
  "cara-cek-keaslian-windows-office-laptop",
  "laptop-lemot-setelah-update-windows",
  "perbedaan-ssd-dan-hdd-mana-lebih-awet",
  "undervolting-cpu-gpu-laptop-gaming-turun-panas",
  "bahaya-software-bajakan-malware-kerusakan",
  "beri-izin-internet-aplikasi-android-windows",
  "sharing-wifi-laptop-ke-hp-hotspot-windows",
];

const techArticles =[
  "apa-itu-room-hp-dan-bahayanya-link-resmi-2025",
  "cara-percepat-koneksi-wifi-di-rumah",
  "emulator-ringan-untuk-pc-low-end-2025-link-resmi",
  "ganti-mac-address-jaringan-dibatasi-aman",
  "google-up-beta-resmi-google-fitur-cara-aktivasi",
  "windows-11-24h2-fitur-resmi-microsoft",
  "windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton",
];

export default function SitemapPage(): JSX.Element {
  return (
    <main className="sitemap-page" role="main" aria-labelledby="sitemap-title">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="sitemap-header mb-10 text-center">
          <h1 id="sitemap-title" className="text-3xl md:text-4xl font-bold mb-3">
          Peta Situs — Riz.Net Official
          </h1>
          <p className="subtitle text-lg text-muted-foreground max-w-3xl mx-auto">
            Daftar lengkap halaman dan artikel teknis. Temukan konten dengan cepat — tanpa iklan, tanpa gangguan.
          </p>
        </header>

        <nav className="sitemap-nav" aria-label="Peta Situs Lengkap">
          <div className="sitemap-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <section className="sitemap-section" aria-labelledby="sec-utama">
              <h2 id="sec-utama" className="section-title text-xl font-bold mb-3 border-b pb-1">
              Utama
              </h2>
              <ul className="sitemap-list space-y-1">
                <li><Link href="/" className="hover:text-blue-500">Beranda</Link></li>
                <li><Link href="/about" className="hover:text-blue-500">Tentang Kami</Link></li>
                <li><Link href="/services" className="hover:text-blue-500">Layanan</Link></li>
                <li><Link href="/contact" className="hover:text-blue-500">Kontak</Link></li>
                <li><Link href="/testimoni" className="hover:text-blue-500">Testimoni</Link></li>
                <li><Link href="/artikel" className="hover:text-blue-500">Artikel</Link></li>
                <li><Link href="/faq" className="hover:text-blue-500">FAQ</Link></li>
                <li><Link href="/garansi" className="hover:text-blue-500">Garansi</Link></li>
                <li><Link href="/update-news" className="hover:text-blue-500">Update Terkini</Link></li>
                <li><Link href="/sitemap" className="hover:text-blue-500 font-semibold">Peta Situs (HTML)</Link></li>
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-legal">
              <h2 id="sec-legal" className="section-title text-xl font-bold mb-3 border-b pb-1">
              Legal & Kebijakan
              </h2>
              <ul className="sitemap-list space-y-1">
                <li><Link href="/privacy" className="hover:text-blue-500">Kebijakan Privasi</Link></li>
                <li><Link href="/cookie" className="hover:text-blue-500">Kebijakan Cookie</Link></li>
                <li><Link href="/terms" className="hover:text-blue-500">Syarat & Ketentuan</Link></li>
                <li><Link href="/disclaimer" className="hover:text-blue-500">Disclaimer</Link></li>
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-utilities">
              <h2 id="sec-utilities" className="section-title text-xl font-bold mb-3 border-b pb-1">
                🛠️ Utilitas & Klien
              </h2>
              <ul className="sitemap-list space-y-1">
                <li><Link href="/search" className="hover:text-blue-500">Pencarian</Link></li>
                <li><Link href="/tracking" className="hover:text-blue-500">Lacak Servis</Link></li>
                <li><Link href="/review" className="hover:text-blue-500">Berikan Ulasan</Link></li>
                <li><Link href="/login" className="hover:text-blue-500">Login (Tim)</Link></li>
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-feed">
              <h2 id="sec-feed" className="section-title text-xl font-bold mb-3 border-b pb-1">
                📝 Feed & API
              </h2>
              <ul className="sitemap-list space-y-1">
                <li><a href="/atom.xml" className="hover:text-blue-500">Atom Feed</a></li>
                <li><a href="/rss.xml" className="hover:text-blue-500">RSS Feed (Artikel)</a></li>
                <li><a href="/sitemap.xml" className="hover:text-blue-500 font-mono">sitemap.xml</a></li>
                <li><a href="/sitemap-articles.xml" className="hover:text-blue-500 font-mono">sitemap-articles.xml</a></li>
              </ul>
            </section>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section className="sitemap-section" aria-labelledby="sec-network">
              <h2 id="sec-network" className="section-title text-xl font-bold mb-3">
              Troubleshooting Jaringan ({networkArticles.length})
              </h2>
              <ul className="sitemap-list space-y-1 text-sm">
                {networkArticles.map((slug) => (
                  <li key={slug}>
                    <Link href={`/artikel/${slug}`} className="line-clamp-2 hover:text-blue-500">
                      {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-hp">
              <h2 id="sec-hp" className="section-title text-xl font-bold mb-3">
               Optimasi & Perawatan HP ({hpArticles.length})
              </h2>
              <ul className="sitemap-list space-y-1 text-sm">
                {hpArticles.map((slug) => (
                  <li key={slug}>
                    <Link href={`/artikel/${slug}`} className="line-clamp-2 hover:text-blue-500">
                      {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-pc">
              <h2 id="sec-pc" className="section-title text-xl font-bold mb-3">
              Laptop & PC ({pcArticles.length})
              </h2>
              <ul className="sitemap-list space-y-1 text-sm">
                {pcArticles.map((slug) => (
                  <li key={slug}>
                    <Link href={`/artikel/${slug}`} className="line-clamp-2 hover:text-blue-500">
                      {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sitemap-section" aria-labelledby="sec-tech">
              <h2 id="sec-tech" className="section-title text-xl font-bold mb-3">
              Update & Teknologi ({techArticles.length})
              </h2>
              <ul className="sitemap-list space-y-1 text-sm">
                {techArticles.map((slug) => (
                  <li key={slug}>
                    <Link href={`/artikel/${slug}`} className="line-clamp-2 hover:text-blue-500">
                      {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </nav>

        <footer className="sitemap-footer mt-12 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>
           Untuk mesin pencari:&nbsp;
            <a href="/sitemap.xml" className="text-blue-500 hover:underline font-mono">/sitemap.xml</a>
          </p>
          <p className="mt-2">
            {new Date().getFullYear()}{" "}
            <a href="/" className="text-blue-500 hover:underline">Riz.Net Official</a> — Anggota ATEI · Servis 24 Jam · Jakarta
          </p>
        </footer>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){
              document.documentElement.classList.add('dark');
            }
          `,
        }}
      />
    </main>
  );
}