// app/(main)/spesifikasi-hp/page.tsx
import { Metadata } from 'next';
import { DeviceSpec, DEVICE_SPECS } from '@/data/smartphone-specs';
import SpecsClient from './SpecsClient';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Katalog Spesifikasi Gadget & Rekomendasi Terlengkap 2025/2026: HP, Laptop, PC, Handheld | Riz.Net',
  description:
    'Database spesifikasi teknis mendalam untuk Smartphone, Laptop Gaming/Kerja, Mini PC, PC Rakitan, Tablet, hingga Handheld Console. Uji lab benchmark AnTuTu, Cinebench, suhu termal, ketahanan sasis, dan catatan reparabilitas teknisi.',
  keywords: [
    'spesifikasi hp terbaru',
    'rekomendasi laptop gaming 2025',
    'laptop kerja tipis oled',
    'spesifikasi pc rakitan workstation',
    'mini pc oculink terbaik',
    'review teknisi elektronik indonesia',
    'handheld pc gaming rog ally steam deck',
    'hp gaming anti panas snapdragon 8 elite',
    'kamera hp setara dslr leica apple',
    'panduan upgrade ram ssd teknisi',
  ],
  alternates: {
    canonical: `${BASE_URL}/spesifikasi-hp`,
  },
  openGraph: {
    title: 'Database Spesifikasi Lengkap Gadget & Komputer — Lab Uji Teknisi Riz.Net',
    description:
      'Analisis arsitektur chipset, sistem pendingin vapor chamber, efisiensi daya, dan kemudahan servis dari teknisi komputer & smartphone profesional.',
    url: `${BASE_URL}/spesifikasi-hp`,
    siteName: 'Riz.Net Engineering & Tech Solutions',
    images: [
      {
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Database Spesifikasi Komprehensif Smartphone, Laptop, PC, dan Gadget Riz.Net',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Katalog Spesifikasi Gadget & Komputer Terlengkap | Uji Lab Riz.Net',
    description: 'Bongkar spesifikasi teknis, benchmark raw score, ketahanan sasis, dan kemudahan servis teknisi.',
    images: [`${BASE_URL}/og.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function SpecsPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Daftar Rekomendasi Gadget & Komputer Terbaik Lab Riz.Net',
    numberOfItems: DEVICE_SPECS.length,
    itemListElement: DEVICE_SPECS.map((device, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: device.name,
        image: device.image,
        description: device.tagline,
        category: device.deviceType.toUpperCase(),
        brand: {
          '@type': 'Brand',
          name: device.brand,
        },
        offers: {
          '@type': 'Offer',
          price: device.priceEstimate,
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
          url: device.buyUrl,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: device.ratingScore,
          bestRating: '10',
          worstRating: '1',
          ratingCount: '250',
        },
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'HP apa yang paling stabil untuk gaming berat kompetitif tanpa throttling?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Untuk kelas flagship, iQOO 13 5G dengan Snapdragon 8 Elite dan vapor chamber 7000mm² memberikan stabilitas frame rate tertinggi. Sementara di rentang harga mid-range sub-5 juta, POCO X6 Pro 5G (Dimensity 8300 Ultra + UFS 4.0) adalah opsi paling bertenaga.',
        },
      },
      {
        '@type': 'Question',
        name: 'Laptop tipis mana yang memiliki baterai paling tahan lama untuk kerja remote?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Apple MacBook Pro 14 M4 Pro memegang rekor efisiensi daya tertinggi di lab kami dengan ketahanan hingga 22-24 jam kerja nyata, tanpa penurunan performa saat berjalan murni menggunakan daya baterai.',
        },
      },
      {
        '@type': 'Question',
        name: 'Apakah Mini PC seperti Minisforum sanggup menjalankan game berat?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sangat sanggup. Model seperti Minisforum UM890 Pro dibekali iGPU Radeon 780M yang mumpuni untuk game esports 1080p, dan memiliki port ekspansi OCuLink (PCIe 4.0 x4 64Gbps) untuk disambungkan ke docking kartu grafis desktop (eGPU) seperti RTX 4070 tanpa hambatan bandwidth yang berarti.',
        },
      },
      {
        '@type': 'Question',
        name: 'Lebih baik memilih ASUS ROG Ally X atau Valve Steam Deck OLED untuk handheld gaming?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pilihlah ROG Ally X jika Anda membutuhkan kompatibilitas native game Windows (Game Pass, Anti-Cheat Valorant/EA FC), RAM 24GB, serta baterai raksasa 80WHr. Pilih Steam Deck OLED jika Anda memprioritaskan kontras layar OLED murni, ergonomi grip, kemudahan navigasi sistem SteamOS, dan ketersediaan sparepart resmi mandiri dari iFixit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Mengapa laptop gaming modern banyak yang menggunakan RAM tersolder (onboard)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Penggunaan memori LPDDR5X onboard memungkinkan jalur transfer frekuensi data super tinggi (7467-8533 MT/s) yang sangat menguntungkan arsitektur NPU AI dan grafis terintegrasi, serta membuat sasis lebih tipis. Namun dari sudut pandang teknisi, kami menyarankan pengguna langsung memilih varian minimal 24GB atau 32GB karena memori tidak dapat ditambah di kemudian hari.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SpecsClient initialSpecs={DEVICE_SPECS} />
    </>
  );
}
