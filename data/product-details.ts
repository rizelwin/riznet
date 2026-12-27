// data/product-details.ts
import type { Product } from './products';

export interface ProductDetailInfo {
  productId: string;
  fullDescription: string;
  technicalSpecs: string[];
  purchaseProcess: string[];
  privacyPolicy: string[];
  customerSupport: string;
  demoInfo?: {
    url: string;
    description: string;
    features: string[];
  };
  liveInfo?: {
    url: string;
    description: string;
    status: string;
  };
  faq: { question: string; answer: string }[];
}

export const productDetails: ProductDetailInfo[] = [
  {
    productId: 'personal',
    fullDescription: `
      Personal Site adalah solusi sempurna untuk membangun kehadiran digital Anda tanpa biaya berulang. 
      Paket ini dirancang khusus untuk mahasiswa, freelancer, profesional, dan siapa saja yang ingin 
      membuat portofolio online atau personal branding yang menarik.
      
      Dengan teknologi modern seperti Next.js dan hosting serverless, website Anda akan loading dengan 
      sangat cepat dan SEO-friendly. Desain yang minimalis dan responsif memastikan pengalaman terbaik 
      di semua perangkat, dari desktop hingga smartphone.
      
      Paket ini termasuk hosting gratis selamanya di platform Vercel atau Netlify, sehingga Anda tidak 
      perlu khawatir tentang biaya maintenance bulanan. Cocok untuk CV online, portofolio karya, atau 
      landing page pribadi.
    `,
    technicalSpecs: [
      'Framework: Next.js 14 (App Router)',
      'Hosting: Vercel Serverless (Free Tier)',
      'Domain: Subdomain .vercel.app atau .netlify.app',
      'SSL Certificate: Let\'s Encrypt (Auto-renewal)',
      'Performance: Lighthouse Score 90+',
      'Responsive Design: Mobile-First Approach',
      'SEO: Meta tags, Open Graph, Schema.org',
      'Analytics: Google Analytics 4 ready',
    ],
    purchaseProcess: [
      'Klik tombol "Start for Free" atau "Pilih Paket"',
      'Isi form data diri (Nama, Email, WhatsApp)',
      'Pilih template desain yang tersedia',
      'Kirim konten (teks, foto, link sosial media)',
      'Tim kami akan membuat website dalam 1-2 hari kerja',
      'Review dan revisi minor (jika ada)',
      'Website go live dan Anda mendapat akses admin',
    ],
    privacyPolicy: [
      'Data pribadi Anda (nama, email, telepon) hanya digunakan untuk proses pembuatan website dan komunikasi',
      'Kami tidak akan menjual atau membagikan data Anda ke pihak ketiga',
      'Konten website menjadi hak milik penuh Anda setelah selesai',
      'Anda dapat meminta penghapusan data kapan saja',
      'Website menggunakan cookies analitik anonim untuk tracking pengunjung',
      'Backup data dilakukan otomatis setiap minggu',
    ],
    customerSupport: `
      Support tersedia melalui:
      - WhatsApp: +62 822-5766-0240 (Senin-Sabtu, 09:00-17:00 WIB)
      - Email: support@riznetofficial.com
      - Response time: Maksimal 24 jam
      - Garansi bug fix: 30 hari setelah launch
    `,
    faq: [
      {
        question: 'Apakah benar gratis selamanya?',
        answer: 'Ya, hosting di Vercel/Netlify free tier gratis selamanya untuk penggunaan personal. Anda hanya bayar di awal untuk jasa pembuatan website.'
      },
      {
        question: 'Bisa ganti domain nanti?',
        answer: 'Tentu! Anda bisa upgrade ke domain custom (.com, .id, dll) kapan saja dengan biaya domain terpisah.'
      },
      {
        question: 'Berapa lama proses pembuatan?',
        answer: 'Normalnya 1-2 hari kerja setelah semua konten diterima. Bisa lebih cepat untuk desain sederhana.'
      },
      {
        question: 'Apakah bisa update konten sendiri?',
        answer: 'Untuk paket Personal, update konten dilakukan oleh tim kami. Untuk update besar, ada biaya tambahan.'
      },
    ],
  },
  {
    productId: 'starter-business',
    fullDescription: `
      Starter Business adalah paket paling populer untuk UMKM dan bisnis kecil yang ingin go digital. 
      Paket ini memberikan fondasi profesional untuk kehadiran online bisnis Anda dengan harga yang 
      sangat terjangkau.
      
      Website 3-5 halaman yang responsif dan SEO-optimized akan membantu bisnis Anda ditemukan di 
      Google. Dilengkapi dengan domain .my.id atau .biz.id (gratis 1 tahun pertama) yang memberikan 
      kesan profesional dan terpercaya.
      
      Hosting NVMe yang cepat memastikan website loading dalam hitungan detik, mengurangi bounce rate 
      dan meningkatkan konversi. Integrasi WhatsApp dan Google Maps memudahkan pelanggan untuk menghubungi 
      dan menemukan lokasi bisnis Anda.
    `,
    technicalSpecs: [
      'Pages: 3-5 Halaman (Home, About, Services, Contact, +1)',
      'Domain: .my.id atau .biz.id (1 tahun pertama gratis)',
      'Hosting: Shared NVMe SSD (Unlimited bandwidth)',
      'SSL: Let\'s Encrypt Wildcard SSL',
      'Email: 1 akun email bisnis (nama@domain.com)',
      'CMS: WordPress atau Static Site (sesuai kebutuhan)',
      'Security: Firewall, Malware Scan, Daily Backup',
      'Performance: CDN Cloudflare, Gzip Compression',
      'SEO: On-page SEO, XML Sitemap, Robots.txt',
    ],
    purchaseProcess: [
      'Pilih paket "Starter Business"',
      'Isi form pemesanan dan pilih nama domain',
      'Pembayaran: Transfer Bank (BCA/Mandiri/BRI) atau E-Wallet',
      'Konfirmasi pembayaran via WhatsApp',
      'Konsultasi awal (via WA/Google Meet)',
      'Pengiriman materi (logo, teks, foto produk/jasa)',
      'Proses desain & development (3-5 hari kerja)',
      'Review dan revisi (maksimal 2x)',
      'Final approval dan website launch',
      'Training singkat cara update konten',
      'Handover akses cPanel dan admin',
    ],
    privacyPolicy: [
      'Semua data bisnis dan informasi sensitif Anda dijaga kerahasiaannya',
      'Domain dan hosting terdaftar atas nama Anda (bukan kami)',
      'Anda memiliki full ownership atas website dan konten',
      'Backup harian tersimpan selama 30 hari',
      'Kami tidak memasang backlink atau iklan pihak ketiga tanpa izin',
      'Data pelanggan yang masuk melalui form website menjadi milik Anda',
      'Compliance dengan UU PDP (Perlindungan Data Pribadi) Indonesia',
    ],
    customerSupport: `
      Support Priority untuk paket Starter Business:
      - WhatsApp Business: +62 822-5766-0240 (Fast response)
      - Email: adminriznet@gmail.com
      - Live Chat: Tersedia di website (Jam kerja)
      - Phone Support: Untuk masalah urgent
      - Response time: Maksimal 4 jam di jam kerja
      - Garansi uptime: 99% (jika down >24 jam, extend hosting 1 bulan)
      - Free maintenance: 30 hari pertama
      - Update konten minor: Gratis 2x/bulan
    `,
    demoInfo: {
      url: 'https://rizelwinhaner.vercel.app',
      description: `
        Lihat contoh website Starter Business yang sudah kami buat untuk personal branding. 
        Website ini menampilkan portofolio profesional dengan desain modern dan clean.
        
        Fitur yang bisa Anda lihat di demo:
        - Navigasi smooth scroll
        - Animasi entrance yang elegan
        - Section About, Skills, Projects, Contact
        - Form kontak fungsional
        - Integrasi sosial media links
        - Mobile-responsive perfect
      `,
      features: [
        'Single Page Application dengan multiple sections',
        'Dark/Light mode toggle',
        'Project gallery dengan filter',
        'Contact form dengan email notification',
        'Fast loading (<2 detik)',
      ],
    },
    faq: [
      {
        question: 'Apa perbedaan domain .my.id dan .biz.id?',
        answer: '.my.id untuk personal/perorangan, .biz.id untuk bisnis/organisasi. Keduanya sama-sama profesional dan terpercaya.'
      },
      {
        question: 'Berapa biaya perpanjangan domain per tahun?',
        answer: 'Domain .my.id sekitar Rp 50.000/tahun, .biz.id sekitar Rp 150.000/tahun. Hosting Rp 300.000/tahun.'
      },
      {
        question: 'Apakah bisa bayar cicil?',
        answer: 'Untuk paket Starter bisa cicil 2x (50% di awal, 50% sebelum launch). Hubungi kami untuk detail.'
      },
      {
        question: 'Bisa request fitur tambahan?',
        answer: 'Tentu! Fitur tambahan seperti toko online, booking system, dll bisa ditambahkan dengan biaya sesuai kompleksitas.'
      },
    ],
  },
  {
    productId: 'business-pro',
    fullDescription: `
      Business Pro adalah solusi all-in-one untuk bisnis yang serius ingin berkembang di dunia digital. 
      Paket ini memberikan Anda website profesional dengan fitur e-commerce dasar, payment gateway, 
      dan optimasi SEO tingkat lanjut.
      
      Dengan domain premium (.com, .id, atau .co.id), bisnis Anda akan terlihat lebih kredibel dan 
      mudah diingat pelanggan. Hosting cloud high performance memastikan website tetap cepat meskipun 
      traffic tinggi.
      
      Fitur e-commerce memungkinkan Anda menjual produk langsung dari website dengan katalog produk, 
      keranjang belanja, dan checkout via WhatsApp atau payment gateway (Midtrans/Xendit). Sistem 
      ini cocok untuk UMKM yang ingin ekspansi ke online selling tanpa ribet platform marketplace.
    `,
    technicalSpecs: [
      'Pages: 5-10 Halaman Custom',
      'Domain: .com / .id / .co.id (1 tahun gratis)',
      'Hosting: Cloud VPS (2GB RAM, SSD Storage)',
      'SSL: Premium Wildcard SSL Certificate',
      'E-Commerce: WooCommerce atau Custom Solution',
      'Payment Gateway: Midtrans / Xendit Integration',
      'Email: 5 akun email bisnis',
      'Database: MySQL/MariaDB Unlimited',
      'Backup: Automated daily + manual backup',
      'CDN: Cloudflare Enterprise',
      'Security: WAF, DDoS Protection, Malware Scan',
      'SEO: Advanced SEO (Schema, Rich Snippets)',
      'Analytics: Google Analytics + Search Console Setup',
    ],
    purchaseProcess: [
      'Pilih paket "Business Pro"',
      'Konsultasi kebutuhan bisnis (via meeting/call)',
      'Penentuan struktur website & fitur',
      'Pembayaran DP 50%',
      'Pembuatan desain mockup (3-5 hari)',
      'Approval desain',
      'Development & integrasi fitur (7-10 hari)',
      'Testing & QA (User Acceptance Test)',
      'Pelatihan penggunaan CMS/E-commerce',
      'Pelunasan 50%',
      'Website launch & migration ke production',
      'Monitoring 2 minggu pasca-launch',
    ],
    privacyPolicy: [
      'Website compliant dengan standar keamanan PCI-DSS untuk payment gateway',
      'Data transaksi pelanggan dienkripsi end-to-end',
      'Privacy policy & terms of service template disediakan',
      'Cookie consent banner untuk compliance GDPR/UU PDP',
      'Data pelanggan tidak dibagikan ke pihak ketiga kecuali required by law',
      'Anda mendapat akses penuh ke database dan source code',
      'NDA (Non-Disclosure Agreement) tersedia untuk proyek sensitif',
    ],
    customerSupport: `
      Priority Support dengan SLA (Service Level Agreement):
      - Dedicated WhatsApp Group (Anda + Tim kami)
      - Phone Support: +62 822-5766-0240 (Prioritas)
      - Email: adminriznet@gmail.com
      - Response time: Maksimal 2 jam (urgent), 6 jam (normal)
      - Uptime guarantee: 99.5% (credit jika dibawah)
      - Free maintenance: 3 bulan pertama
      - Update konten: Gratis 5x/bulan (minor changes)
      - Monthly consultation: 2x per bulan (30 menit/session)
      - Emergency support: Tersedia 24/7 untuk downtime
    `,
    liveInfo: {
      url: 'https://defensestudio.vercel.app',
      description: `
        Defense Studio adalah contoh website Business Pro yang kami buat untuk studio kreatif. 
        Website ini menampilkan portofolio profesional dengan fitur booking dan inquiry system.
        
        Fitur unggulan yang bisa Anda lihat:
        - Portfolio gallery dengan filter kategori
        - Service pages dengan pricing table
        - Booking consultation form
        - Testimonials section
        - Blog/Articles section
        - Contact form dengan auto-responder
        - Social media integration
        - SEO optimized structure
      `,
      status: 'Live & Production Ready',
    },
    faq: [
      {
        question: 'Berapa lama proses pembuatan Business Pro?',
        answer: 'Normalnya 2-3 minggu tergantung kompleksitas dan kecepatan approval dari klien.'
      },
      {
        question: 'Apakah payment gateway bisa langsung terima pembayaran?',
        answer: 'Ya, setelah verifikasi dokumen bisnis Anda disetujui Midtrans/Xendit (biasanya 3-5 hari kerja).'
      },
      {
        question: 'Bisa integrasi dengan Instagram/Tokopedia?',
        answer: 'Bisa! Kami bisa integrasi Instagram feed, atau sync produk dari Tokopedia/Shopee (ada biaya tambahan).'
      },
      {
        question: 'Apakah ada biaya tersembunyi?',
        answer: 'Tidak. Semua biaya sudah include di harga paket. Yang tidak termasuk: domain tahun ke-2, hosting tahun ke-2, dan fitur custom tambahan.'
      },
    ],
  },
];

export const getProductDetail = (productId: string): ProductDetailInfo | undefined => {
  return productDetails.find(detail => detail.productId === productId);
};

export const getDemoDescription = (productId: string) => {
  const detail = getProductDetail(productId);
  return detail?.demoInfo;
};

export const getLiveDescription = (productId: string) => {
  const detail = getProductDetail(productId);
  return detail?.liveInfo;
};