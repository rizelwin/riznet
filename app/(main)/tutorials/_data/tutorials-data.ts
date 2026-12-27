// app/(main)/tutorials/_data/tutorials-data.ts

import { RIZGATES_SEO_TAGS } from '@/lib/constants/seo-tags';

export interface TutorialArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'web-dev' | 'legalitas' | 'freelance' | 'productivity';
  difficulty: 'Pemula' | 'Menengah' | 'Lanjutan';
  author: string;
  editedBy: string;
  publishedAt: string;
  readTime: number;
  thumbnail: string;
  tags: string[];
  views: number;
}

const getTags = (...specificTags: string[]) => {
  return Array.from(new Set([...specificTags, ...RIZGATES_SEO_TAGS.visible.slice(0, 10)]));
};

export const tutorialsData: TutorialArticle[] = [
  {
    id: 'tutorial-website-pemula-lengkap',
    title: 'Panduan Lengkap Membuat Website Pertama untuk Pemula (Tanpa Coding)',
    excerpt: 'Langkah demi langkah membangun website profesional dari nol menggunakan platform modern, cocok untuk bisnis atau portofolio pribadi.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed">Membuat website di era digital bukan lagi hal yang menakutkan. Dengan adanya berbagai platform <em>No-Code</em> dan <em>Low-Code</em>, siapa pun dapat memiliki website profesional dalam hitungan jam, bahkan tanpa pengetahuan pemrograman sama sekali. Panduan ini akan memandu Anda dari tahap perencanaan hingga website Anda <em>live</em> di internet.</p>

        <div class="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-2xl border-l-4 border-blue-500 my-6">
          <h4 class="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Apa yang Akan Anda Pelajari:
          </h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li>• Memahami perbedaan Domain, Hosting, dan CMS.</li>
            <li>• Langkah praktis instalasi dan konfigurasi awal.</li>
            <li>• Tips memilih desain yang responsif dan SEO-friendly.</li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah 1: Tentukan Tujuan Website</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Sebelum membeli apa pun, tanyakan pada diri sendiri: Apakah ini untuk portofolio pribadi, profil perusahaan, toko online, atau blog? Tujuan ini akan menentukan platform yang tepat. Untuk portofolio, WordPress atau Webflow sangat direkomendasikan. Untuk toko online, Shopify atau WooCommerce adalah pilihan utama.</p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah 2: Memilih Nama Domain dan Hosting</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Domain adalah alamat website Anda (contoh: <strong>riznetofficial.com</strong>), sedangkan hosting adalah "tanah" tempat file website Anda disimpan.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 class="font-bold mb-2">Tips Memilih Domain:</h4>
            <ul class="text-sm text-slate-600 dark:text-slate-400 list-disc list-inside">
              <li>Gunakan ekstensi .com atau .id untuk kredibilitas.</li>
              <li>Pendek, mudah diingat, dan mudah dieja.</li>
              <li>Hindari angka dan tanda hubung (-).</li>
            </ul>
          </div>
          <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 class="font-bold mb-2">Tips Memilih Hosting:</h4>
            <ul class="text-sm text-slate-600 dark:text-slate-400 list-disc list-inside">
              <li>Pastikan memiliki fitur SSL Gratis (HTTPS).</li>
              <li>Cari yang menawarkan backup harian otomatis.</li>
              <li>Perhatikan kecepatan server (NVMe SSD lebih baik).</li>
            </ul>
          </div>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah 3: Instalasi CMS (Content Management System)</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Kebanyakan penyedia hosting modern menawarkan fitur "1-Click Install" untuk WordPress. Cukup masuk ke cPanel atau dashboard hosting Anda, cari menu "Softaculous" atau "WordPress Installer", isi detail situs, dan klik install. Proses ini biasanya memakan waktu kurang dari 5 menit.</p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah 4: Kustomisasi Tema dan Konten</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Setelah login ke dashboard WordPress (<em>namadomain.com/wp-admin</em>), navigasi ke <strong>Appearance > Themes</strong>. Pilih tema yang ringan dan responsif seperti Astra atau GeneratePress. Gunakan page builder seperti Elementor untuk menyusun halaman dengan sistem <em>drag-and-drop</em> yang intuitif.</p>

        <div class="mt-8 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800">
          <h4 class="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💡 Pro Tip dari Riz.Net:</h4>
          <p class="text-sm text-emerald-700 dark:text-emerald-300">Jangan terlalu banyak menginstal plugin. Setiap plugin tambahan memperlambat kecepatan website Anda. Instal hanya yang esensial: SEO (RankMath), Keamanan (Wordfence), dan Cache (WP Rocket/LiteSpeed).</p>
        </div>
      </div>
    `,
    category: 'web-dev',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-09T10:00:00Z',
    readTime: 12,
    thumbnail: '/og/cara-membuat-website-pemula.webp',
    tags: getTags('Web Development', 'WordPress', 'Pemula', 'Tutorial Website'),
    views: 15420,
  },
  {
    id: 'tutorial-domain-hosting-terbaik',
    title: 'Cara Memilih Domain dan Hosting Terbaik untuk Bisnis Anda',
    excerpt: 'Jangan salah pilih! Pelajari kriteria teknis dan non-teknis dalam memilih infrastruktur web agar bisnis Anda online tanpa hambatan.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed">Domain dan hosting adalah fondasi dari setiap kehadiran digital. Memilih yang salah dapat mengakibatkan website lambat, sering down, atau bahkan kehilangan data. Artikel ini akan membongkar rahasia teknis yang sering dilewatkan oleh pemula.</p>
        
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">1. Memahami Jenis-Jenis Hosting</h3>
        <ul class="space-y-4 mt-4">
          <li class="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <strong class="text-blue-600 dark:text-blue-400">Shared Hosting:</strong> Cocok untuk pemula. Sumber daya server dibagi dengan pengguna lain. Murah, tetapi performa bisa turun jika situs lain di server yang sama mengalami lonjakan traffic.
          </li>
          <li class="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <strong class="text-purple-600 dark:text-purple-400">VPS (Virtual Private Server):</strong> Langkah selanjutnya. Anda mendapatkan sumber daya yang dijamin (dedicated RAM/CPU). Cocok untuk bisnis yang sedang berkembang dan membutuhkan kontrol lebih.
          </li>
          <li class="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <strong class="text-emerald-600 dark:text-emerald-400">Cloud Hosting:</strong> Paling andal. Website Anda di-host di jaringan server. Jika satu server mati, server lain langsung mengambil alih (uptime 99.99%).
          </li>
        </ul>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">2. Checklist Wajib Sebelum Membeli</h3>
        <div class="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 my-6">
          <table class="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead class="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Fitur</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Kenapa Penting?</th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
              <tr>
                <td class="px-6 py-4 text-sm font-medium">Free SSL Certificate</td>
                <td class="px-6 py-4 text-sm text-slate-500">Wajib untuk HTTPS dan kepercayaan Google (SEO).</td>
              </tr>
              <tr>
                <td class="px-6 py-4 text-sm font-medium">Daily Backup</td>
                <td class="px-6 py-4 text-sm text-slate-500">Menyelamatkan data Anda jika terjadi error atau hack.</td>
              </tr>
              <tr>
                <td class="px-6 py-4 text-sm font-medium">NVMe SSD Storage</td>
                <td class="px-6 py-4 text-sm text-slate-500">Kecepatan baca/tulis 10x lebih cepat dari SSD biasa.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-slate-700 dark:text-slate-300">Investasi pada hosting yang baik adalah investasi pada reputasi bisnis Anda. Jangan tergiur harga murah yang mengorbankan kecepatan dan keamanan.</p>
      </div>
    `,
    category: 'web-dev',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-08T14:00:00Z',
    readTime: 8,
    thumbnail: '/og/pilih-domain-hosting-terbaik.webp',
    tags: getTags('Hosting', 'Domain', 'Infrastruktur Web', 'Bisnis Online'),
    views: 12300,
  },
  {
    id: 'tutorial-optimasi-seo-dasar',
    title: 'Optimasi SEO Dasar agar Website Baru Cepat Muncul di Halaman 1 Google',
    excerpt: 'Strategi Search Engine Optimization (SEO) on-page yang terbukti efektif untuk meningkatkan visibilitas website tanpa biaya iklan.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed">Membuat website itu mudah, tetapi membuatnya <em>ditemukan</em> adalah tantangan tersendiri. SEO (Search Engine Optimization) adalah seni dan ilmu membuat website Anda disukai oleh algoritma Google. Berikut adalah panduan praktis SEO On-Page untuk pemula.</p>
        
        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">1. Riset Kata Kunci (Keyword Research)</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Jangan menebak-nebak apa yang dicari orang. Gunakan alat gratis seperti <strong>Google Keyword Planner</strong> atau <strong>Ubersuggest</strong>. Cari kata kunci dengan volume pencarian menengah tetapi tingkat kompetisi rendah (Long-tail keywords). Contoh: Daripada "Jasa Service Laptop", gunakan "Jasa Service Laptop Asus Terpercaya di Jakarta Pusat".</p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">2. Optimasi Judul dan Meta Deskripsi</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Tag <code>&lt;title&gt;</code> adalah faktor ranking paling penting. Pastikan kata kunci utama ada di depan judul. Meta deskripsi tidak secara langsung memengaruhi ranking, tetapi memengaruhi <em>Click-Through Rate</em> (CTR). Buatlah deskripsi yang menarik dan mengandung kata kunci.</p>

        <div class="bg-amber-50 dark:bg-amber-950/30 p-6 rounded-2xl border-l-4 border-amber-500 my-6">
          <h4 class="font-bold text-slate-900 dark:text-white mb-2">⚠️ Kesalahan Umum SEO:</h4>
          <ul class="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1">
            <li><strong>Keyword Stuffing:</strong> Memasukkan kata kunci secara berlebihan hingga tidak enak dibaca.</li>
            <li><strong>Duplikat Konten:</strong> Menyalin artikel dari website lain. Google akan menghukum situs Anda.</li>
            <li><strong>Mengabaikan Mobile:</strong> Google menggunakan <em>Mobile-First Indexing</em>. Jika situs Anda buruk di HP, ranking Anda akan turun.</li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">3. Kecepatan Website (Core Web Vitals)</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Google sangat memperhatikan pengalaman pengguna. Gunakan <strong>Google PageSpeed Insights</strong> untuk menguji situs Anda. Kompres gambar menggunakan format WebP, aktifkan caching, dan minimalkan penggunaan JavaScript yang tidak perlu.</p>
      </div>
    `,
    category: 'web-dev',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-07T09:30:00Z',
    readTime: 10,
    thumbnail: '/og/optimasi-seo-dasar-google.webp',
    tags: getTags('SEO', 'Digital Marketing', 'Google Ranking', 'Web Traffic'),
    views: 18900,
  },

  {
    id: 'tutorial-nib-oss-rba-lengkap',
    title: 'Panduan Lengkap Mengurus NIB (Nomor Induk Berusaha) via OSS RBA',
    excerpt: 'Tutorial step-by-step mendaftar NIB secara gratis dan legal melalui sistem Online Single Submission Risk-Based Approach (OSS RBA) pemerintah.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed">Memiliki legalitas usaha adalah langkah krusial untuk membangun kepercayaan klien, terutama bagi freelancer dan pelaku UMKM. NIB (Nomor Induk Berusaha) kini berfungsi sebagai identitas tunggal yang menggantikan TDP, Angkutan, dan nomor impor, sekaligus bisa berfungsi sebagai NPWP Badan.</p>

        <div class="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-2xl border-l-4 border-emerald-500 my-6">
          <h4 class="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Manfaat Memiliki NIB:
          </h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li>• Legalitas usaha yang diakui negara.</li>
            <li>• Akses ke pembiayaan perbankan (KUR).</li>
            <li>• Kemampuan mengikuti tender proyek pemerintah atau swasta.</li>
            <li>• Kemudahan dalam pengurusan izin lokasi dan bangunan.</li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Persyaratan Dokumen</h3>
        <ul class="space-y-2 text-slate-700 dark:text-slate-300 list-disc list-inside mb-6">
          <li>KTP Elektronik (e-KTP) yang masih berlaku.</li>
          <li>Nomor NPWP Pribadi (Wajib).</li>
          <li>Alamat email dan nomor telepon aktif.</li>
          <li>Data rinci tentang kegiatan usaha (KBLI 2020).</li>
        </ul>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah-Langkah Pendaftaran OSS RBA</h3>
        <div class="space-y-4">
          <div class="flex gap-4">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</div>
            <div>
              <h4 class="font-bold text-slate-900 dark:text-white">Akses Portal OSS</h4>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Buka <a href="https://oss.go.id" target="_blank" class="text-blue-600 hover:underline">oss.go.id</a> dan klik "Daftar". Pilih jenis pelaku usaha (Perorangan atau Badan Usaha).</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</div>
            <div>
              <h4 class="font-bold text-slate-900 dark:text-white">Verifikasi Data</h4>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Isi data sesuai KTP dan NPWP. Pastikan nama dan NIK identik dengan database Dukcapil dan Pajak.</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">3</div>
            <div>
              <h4 class="font-bold text-slate-900 dark:text-white">Input Data Usaha & KBLI</h4>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Pilih Kode Bidang Usaha (KBLI 2020). Untuk jasa teknologi/web, biasanya menggunakan kode <strong>62011</strong> (Aktivitas Pemrograman Komputer).</p>
            </div>
          </div>
          <div class="flex gap-4">
            <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">4</div>
            <div>
              <h4 class="font-bold text-slate-900 dark:text-white">Terbitnya NIB</h4>
              <p class="text-slate-600 dark:text-slate-400 text-sm">Setelah semua data diverifikasi, klik "Terbitkan NIB". Dokumen akan langsung tersedia untuk diunduh dalam format PDF.</p>
            </div>
          </div>
        </div>

        <div class="mt-8 p-4 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-800">
          <h4 class="font-bold text-red-800 dark:text-red-200 mb-2">⚠️ Peringatan Penting:</h4>
          <p class="text-sm text-red-700 dark:text-red-300">Pastikan Anda memilih KBLI yang tepat. Kesalahan pemilihan KBLI dapat menyebabkan penolakan izin atau masalah di kemudian hari saat pengajuan kredit atau tender.</p>
        </div>
      </div>
    `,
    category: 'legalitas',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-06T11:00:00Z',
    readTime: 15,
    thumbnail: '/og/cara-urus-nib-oss-rba.webp',
    tags: getTags('Legalitas', 'NIB', 'OSS RBA', 'UMKM', 'Bisnis'),
    views: 22100,
  },
  {
    id: 'tutorial-npwp-freelancer',
    title: 'Cara Membuat NPWP Pribadi dan Badan Usaha untuk Freelancer',
    excerpt: 'Pentingnya memiliki NPWP untuk freelancer dan panduan lengkap pendaftaran NPWP secara online melalui situs resmi Direktorat Jenderal Pajak.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Sebagai freelancer atau pekerja lepas, memiliki NPWP bukan hanya kewajiban, tetapi juga kebutuhan untuk membuka rekening bisnis, mengikuti tender, dan menghindari potongan pajak yang lebih tinggi (20% lebih tinggi dari tarif normal jika tidak memiliki NPWP).</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Syarat Pendaftaran NPWP Online</h3><ul class="list-disc list-inside space-y-2 text-slate-700 dark:text-slate-300"><li>Scan/Foto e-KTP yang jelas.</li><li>Untuk perempuan yang sudah menikah: Kartu NPWP suami dan Surat Pernyataan ingin hak dan kewajiban perpajakan terpisah.</li><li>Untuk usaha perorangan: Foto tempat usaha (tampak depan) dan bukti kepemilikan/sewa tempat.</li></ul><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah Pendaftaran via ereg.pajak.go.id</h3><p class="text-slate-700 dark:text-slate-300">1. Buka situs <strong>ereg.pajak.go.id</strong> dan buat akun menggunakan email aktif.<br>2. Verifikasi email Anda melalui tautan yang dikirimkan.<br>3. Login dan pilih menu "Daftar NPWP".<br>4. Isi formulir data pribadi, data pekerjaan, dan data usaha dengan jujur dan teliti.<br>5. Unggah dokumen persyaratan yang telah discan.<br>6. Setelah submit, Anda akan mendapatkan Kode Verifikasi. Tunggu email konfirmasi berisi NPWP dan Kartu NPWP digital Anda.</p><div class="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800"><p class="text-sm text-blue-800 dark:text-blue-300"><strong>Catatan:</strong> Freelancer dengan omzet di bawah Rp 500 juta per tahun dapat memanfaatkan fasilitas PPh Final UMKM 0,5% yang sangat ringan, asalkan NPWP sudah terdaftar.</p></div></div>`,
    category: 'legalitas',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-05T10:00:00Z',
    readTime: 8,
    thumbnail: '/og/cara-buat-npwp-freelancer.webp',
    tags: getTags('NPWP', 'Pajak', 'Freelancer', 'Keuangan'),
    views: 14500,
  },
  {
    id: 'tutorial-hak-cipta-logo-brand',
    title: 'Cara Mengurus Hak Cipta (HAKI) untuk Logo dan Brand Bisnis',
    excerpt: 'Lindungi aset intelektual Anda. Pelajari cara mendaftarkan merek dan hak cipta logo agar tidak dicuri atau disalahgunakan oleh pihak lain.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Banyak pelaku usaha baru yang mengabaikan pendaftaran merek, baru menyadari pentingnya ketika nama brand mereka sudah besar dan tiba-tiba didahului pendaftarannya oleh pihak lain (bad faith). Mendaftarkan HAKI adalah langkah defensif yang murah dibandingkan biaya gugatan hukum.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Perbedaan Hak Cipta dan Merek</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6"><div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"><h4 class="font-bold text-blue-600 mb-2">Hak Cipta</h4><p class="text-sm text-slate-600 dark:text-slate-400">Melindungi <em>ekspresi</em> karya (desain logo, tulisan, kode program). Otomatis ada saat karya dibuat, tapi pendaftaran memberi alat bukti yang kuat.</p></div><div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"><h4 class="font-bold text-purple-600 mb-2">Merek (Trademark)</h4><p class="text-sm text-slate-600 dark:text-slate-400">Melindungi <em>identitas</em> bisnis (nama brand, logo yang digunakan untuk barang/jasa). Wajib didaftarkan ke DJKI untuk mendapatkan hak eksklusif.</p></div></div><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah Pendaftaran Merek di DJKI</h3><ol class="list-decimal list-inside space-y-3 text-slate-700 dark:text-slate-300"><li><strong>Cek Potensi Merek:</strong> Gunakan layanan <em>Search Merek</em> di situs <a href="https://pdsp.dgip.go.id" class="text-blue-600 hover:underline">pdsp.dgip.go.id</a> untuk memastikan nama/logo Anda belum dipakai orang lain di kelas yang sama.</li><li><strong>Buat Akun DJKI:</strong> Daftar di <a href="https://merek.dgip.go.id" class="text-blue-600 hover:underline">merek.dgip.go.id</a>.</li><li><strong>Isi Formulir & Unggah:</strong> Pilih kelas barang/jasa (misal: Kelas 42 untuk jasa IT), unggah file logo (format JPG/PNG), dan bayar PNBP (sekitar Rp 1.800.000 untuk perorangan/UMKM).</li><li><strong>Tunggu Proses:</strong> Proses pemeriksaan substantif memakan waktu 9-12 bulan. Jika lolos, Anda akan menerima Sertifikat Merek yang berlaku selama 10 tahun.</li></ol></div>`,
    category: 'legalitas',
    difficulty: 'Lanjutan',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-04T13:00:00Z',
    readTime: 10,
    thumbnail: '/og/cara-urus-haki-merek-dagang.webp',
    tags: getTags('HAKI', 'Merek Dagang', 'DJKI', 'Legalitas Bisnis'),
    views: 9800,
  },
  {
    id: 'tutorial-kontrak-kerja-freelance',
    title: 'Panduan Legalitas Freelancer: Membuat Kontrak Kerja dan Invoice yang Sah',
    excerpt: 'Hindari penipuan dan sengketa pembayaran. Template dan panduan menyusun perjanjian kerja sama (PKS) yang mengikat secara hukum.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Bekerja tanpa kontrak adalah resep bencana bagi seorang freelancer. Kontrak bukan berarti Anda tidak percaya pada klien, melainkan bentuk profesionalisme yang melindungi kedua belah pihak jika terjadi kesalahpahaman.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Elemen Wajib dalam Kontrak Freelance</h3><ul class="space-y-3 text-slate-700 dark:text-slate-300"><li><strong>Ruang Lingkup Pekerjaan (Scope of Work):</strong> Jelaskan secara spesifik apa yang akan Anda kerjakan, dan lebih penting, apa yang <em>tidak</em> termasuk (out of scope).</li><li><strong>Timeline & Revisi:</strong> Tentukan jumlah revisi yang termasuk dalam harga (misal: 2x revisi mayor). Revisi tambahan dikenakan biaya tambahan.</li><li><strong>Skema Pembayaran:</strong> Wajib ada uang muka (DP) minimal 30-50% sebelum pekerjaan dimulai. Sisa pembayaran setelah serah terima final.</li><li><strong>Hak Kekayaan Intelektual:</strong> Tegaskan bahwa hak cipta baru berpindah ke klien <strong>setelah</strong> pelunasan 100%.</li></ul><div class="mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800"><h4 class="font-bold text-amber-800 dark:text-amber-200 mb-2">💡 Tips Penagihan (Invoice):</h4><p class="text-sm text-amber-700 dark:text-amber-300">Selalu gunakan format invoice profesional yang mencantumkan: Nomor Invoice, Tanggal Jatuh Tempo (Due Date), Detail Bank, dan NPWP Anda. Gunakan tools seperti Jurnal, Majoo, atau template Canva gratis.</p></div></div>`,
    category: 'legalitas',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-03T09:00:00Z',
    readTime: 9,
    thumbnail: '/og/kontrak-kerja-freelancer.webp',
    tags: getTags('Kontrak Kerja', 'Invoice', 'Freelance', 'Hukum Bisnis'),
    views: 11200,
  },

  {
    id: 'tutorial-mulai-karir-freelance',
    title: 'Panduan Memulai Karir Freelance dari Nol untuk Pemula',
    excerpt: 'Dari bingung mencari klien hingga mendapatkan penghasilan pertama. Roadmap lengkap membangun karir freelance yang berkelanjutan.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed">Freelance bukan sekadar "kerja di rumah pakai piyama". Ini adalah menjalankan bisnis satu orang (solopreneur). Anda adalah CEO, marketer, akuntan, dan eksekutor sekaligus. Panduan ini akan membantu Anda membangun fondasi yang kuat.</p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Fase 1: Identifikasi Skill yang Bisa Dijual</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Jangan mencoba menjadi "jack of all trades". Spesialisasi adalah kunci. Apakah Anda ahli di desain UI/UX, penulisan artikel SEO, pemrograman React, atau manajemen media sosial? Pilih satu niche utama dan kuasai.</p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Fase 2: Bangun Portofolio (Meski Belum Ada Klien)</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Klien tidak peduli dengan ijazah Anda; mereka peduli dengan <em>bukti</em> Anda bisa mengerjakan tugas. Jika belum punya klien bayar:</p>
        <ul class="list-disc list-inside space-y-2 text-slate-700 dark:text-slate-300 mt-2">
          <li>Buat proyek fiktif (misal: redesain website perusahaan lokal yang buruk).</li>
          <li>Tawarkan jasa gratis/berbayar rendah ke teman atau UMKM lokal untuk membangun testimoni.</li>
          <li>Kontribusikan pada proyek open-source.</li>
        </ul>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Fase 3: Strategi Mencari Klien Pertama</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 class="font-bold mb-2">Platform Freelance (Upwork, Fiverr, Projects.co.id)</h4>
            <p class="text-sm text-slate-600 dark:text-slate-400">Kompetisi tinggi, tapi traffic klien sudah ada. Kunci sukses: Profil lengkap, proposal yang dipersonalisasi, dan harga kompetitif di awal.</p>
          </div>
          <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 class="font-bold mb-2">Networking & Media Sosial</h4>
            <p class="text-sm text-slate-600 dark:text-slate-400">Optimalkan profil LinkedIn. Bagikan proses kerja Anda di Twitter/Instagram. Banyak klien datang dari rekomendasi (referral) jika Anda aktif membangun personal branding.</p>
          </div>
        </div>

        <div class="mt-8 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800">
          <h4 class="font-bold text-emerald-800 dark:text-emerald-200 mb-2">🚀 Mindset Freelancer Sukses:</h4>
          <p class="text-sm text-emerald-700 dark:text-emerald-300">Jangan bersaing dengan harga termurah. Bersainglah dengan nilai (value), komunikasi yang responsif, dan kualitas hasil kerja yang konsisten. Klien yang baik lebih memilih membayar lebih untuk ketenangan pikiran.</p>
        </div>
      </div>
    `,
    category: 'freelance',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-02T08:00:00Z',
    readTime: 11,
    thumbnail: '/og/mulai-karir-freelance-pemula.webp',
    tags: getTags('Freelance', 'Karir', 'Remote Work', 'Produktivitas'),
    views: 25600,
  },
  {
    id: 'tutorial-profil-upwork-fiverr',
    title: 'Cara Membuat Profil Freelancer yang Menarik di Upwork & Fiverr',
    excerpt: 'Optimalkan profil Anda agar dilirik oleh klien internasional. Tips menulis bio, menentukan rate, dan memilih portfolio yang tepat.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Di platform seperti Upwork atau Fiverr, profil Anda adalah toko etalase Anda. Klien hanya punya waktu beberapa detik untuk memutuskan apakah Anda layak diwawancarai atau tidak. Berikut adalah anatomi profil yang memenangkan proyek.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">1. Judul Profil (Title) yang Spesifik</h3><p class="text-slate-700 dark:text-slate-300">Hindari judul generik seperti "Web Developer". Gunakan: <strong>"Senior React Developer | Next.js & Tailwind CSS Specialist | 5+ Years Exp"</strong>. Ini langsung menyasar kata kunci yang dicari klien.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">2. Foto Profil Profesional</h3><p class="text-slate-700 dark:text-slate-300">Gunakan foto wajah yang jelas, tersenyum, dengan latar belakang polos atau blur. Hindari selfie, foto bersama orang lain, atau logo perusahaan (kecuali Anda mewakili agensi).</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">3. Deskripsi (Overview) yang Berfokus pada Klien</h3><p class="text-slate-700 dark:text-slate-300">Jangan mulai dengan "Saya adalah lulusan...". Mulailah dengan solusi: <em>"Apakah Anda membutuhkan website yang cepat dan SEO-friendly? Saya membantu bisnis meningkatkan konversi melalui..."</em>. Sebutkan pencapaian dengan angka (misal: "Meningkatkan kecepatan loading sebesar 40%").</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">4. Portfolio yang Terkurasi</h3><p class="text-slate-700 dark:text-slate-300">Unggah 3-5 proyek terbaik Anda. Untuk setiap proyek, jelaskan: <strong>Tantangan</strong>, <strong>Solusi yang Anda berikan</strong>, dan <strong>Hasil</strong> (gunakan screenshot atau link live).</p></div>`,
    category: 'freelance',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-09-01T10:00:00Z',
    readTime: 8,
    thumbnail: '/og/optimasi-profil-upwork-fiverr.webp',
    tags: getTags('Upwork', 'Fiverr', 'Personal Branding', 'Freelance Platform'),
    views: 18300,
  },
  {
    id: 'tutorial-strategi-harga-freelance',
    title: 'Strategi Menentukan Harga Jasa Freelance agar Tidak Rugi',
    excerpt: 'Berhenti underprice! Pelajari cara menghitung rate per jam atau per proyek dengan memperhitungkan biaya operasional, pajak, dan nilai pasar.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Salah satu kesalahan terbesar freelancer pemula adalah menetapkan harga berdasarkan "berapa yang mereka butuhkan untuk hidup", bukan "berapa nilai yang mereka berikan" atau "berapa biaya operasional bisnis".</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Metode 1: Reverse Engineering (Target Penghasilan)</h3><div class="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg my-4 text-sm font-mono"><p>Target Penghasilan Bersih Bulanan: Rp 10.000.000</p><p>+ Pajak & Asuransi (20%): Rp 2.500.000</p><p>+ Biaya Operasional (Internet, Software, Listrik): Rp 1.500.000</p><p><strong>= Target Kotor: Rp 14.000.000</strong></p><p>Jam kerja produktif per bulan (bukan 40 jam/minggu, tapi sekitar 20 jam/minggu untuk deep work): 80 jam.</p><p><strong>Minimum Hourly Rate: Rp 14.000.000 / 80 = Rp 175.000/jam</strong></p></div><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Metode 2: Value-Based Pricing</h3><p class="text-slate-700 dark:text-slate-300">Jika website yang Anda buat bisa menghasilkan Rp 100 juta/bulan untuk klien, maka harga Rp 10 juta untuk website tersebut sangat murah bagi mereka, meski Anda hanya mengerjakannya dalam 3 hari. Hargai berdasarkan <em>nilai</em>, bukan hanya <em>waktu</em>.</p><div class="mt-6 p-4 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-800"><h4 class="font-bold text-red-800 dark:text-red-200 mb-2">🚫 Tanda Anda Underprice:</h4><p class="text-sm text-red-700 dark:text-red-300">Anda merasa kesal setiap kali menerima pesan dari klien tersebut, atau Anda harus mengambil terlalu banyak proyek sekaligus hanya untuk mencapai target penghasilan dasar.</p></div></div>`,
    category: 'freelance',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-30T14:00:00Z',
    readTime: 9,
    thumbnail: '/og/cara-hitung-harga-freelance.webp',
    tags: getTags('Pricing Strategy', 'Freelance Rate', 'Keuangan Bisnis', 'Negosiasi'),
    views: 21400,
  },
  {
    id: 'tutorial-menulis-proposal-pitching',
    title: 'Cara Menulis Proposal dan Pitching yang Lolos Seleksi Klien',
    excerpt: 'Tingkatkan win rate proyek Anda. Formula menulis cover letter atau proposal yang langsung menonjol di antara ratusan pelamar lainnya.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Klien tidak membaca proposal Anda; mereka memindai (scan) proposal Anda. Anda punya waktu kurang dari 10 detik untuk membuat mereka tertarik. Lupakan template copy-paste yang kaku.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Formula Pitching 4 Paragraf</h3><ol class="space-y-4 text-slate-700 dark:text-slate-300"><li><strong>Paragraf 1: The Hook (Pancingan).</strong> Tunjukkan bahwa Anda benar-benar membaca deskripsi proyek mereka. <em>"Halo, saya melihat Anda membutuhkan landing page untuk produk kopi dengan target audiens usia 20-30 tahun..."</em></li><li><strong>Paragraf 2: Bukti Relevansi.</strong> Sebutkan 1-2 proyek serupa yang pernah Anda kerjakan dan <strong>hasilnya</strong>. <em>"Saya baru saja menyelesaikan proyek serupa untuk Brand X, yang meningkatkan konversi mereka sebesar 15% dalam sebulan."</em> (Lampirkan link).</li><li><strong>Paragraf 3: Rencana Aksi Singkat.</strong> Berikan gambaran bagaimana Anda akan menyelesaikan masalah mereka. Ini menunjukkan Anda sudah memikirkan solusinya.</li><li><strong>Paragraf 4: Call to Action (CTA).</strong> Akhiri dengan pertanyaan yang memancing balasan. <em>"Apakah Anda tersedia untuk panggilan Zoom 10 menit besok siang untuk mendiskusikan detailnya?"</em></li></ol><div class="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800"><p class="text-sm text-blue-800 dark:text-blue-300"><strong>Pro Tip:</strong> Jika platform mengizinkan, kirimkan video Loom berdurasi 1-2 menit yang menjelaskan ide Anda. Ini akan meningkatkan peluang Anda dipilih hingga 300% karena menunjukkan usaha ekstra dan kemampuan komunikasi.</p></div></div>`,
    category: 'freelance',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-29T09:00:00Z',
    readTime: 7,
    thumbnail: '/og/cara-menulis-proposal-freelance.webp',
    tags: getTags('Proposal', 'Pitching', 'Sales', 'Komunikasi Bisnis'),
    views: 16700,
  },
  {
    id: 'tutorial-manajemen-waktu-freelancer',
    title: 'Manajemen Waktu dan Produktivitas untuk Freelancer Sukses',
    excerpt: 'Atasi prokrastinasi dan burnout. Teknik time-blocking, pomodoro, dan tools yang wajib dimiliki untuk mengatur jadwal kerja mandiri.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Kebebasan jadwal adalah pedang bermata dua bagi freelancer. Tanpa disiplin, "kerja kapan saja" dengan cepat berubah menjadi "kerja sepanjang waktu" tanpa hasil yang jelas.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">1. Teknik Time Blocking</h3><p class="text-slate-700 dark:text-slate-300">Jangan bekerja dari to-do list yang panjang. Jadwalkan tugas spesifik ke dalam blok waktu di kalender Anda. Contoh: 09:00-11:00 (Deep Work: Coding), 13:00-14:00 (Admin: Balas email & invoice).</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">2. Aturan 2 Menit & Pomodoro</h3><p class="text-slate-700 dark:text-slate-300">Jika ada tugas yang bisa diselesaikan dalam 2 menit (misal: membalas chat klien singkat), lakukan segera. Untuk tugas besar, gunakan teknik Pomodoro (25 menit kerja fokus, 5 menit istirahat) untuk menjaga stamina mental.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">3. Pisahkan Ruang Kerja dan Ruang Istirahat</h3><p class="text-slate-700 dark:text-slate-300">Otak Anda mengasosiasikan lokasi dengan aktivitas. Bekerja di tempat tidur akan membuat Anda sulit tidur malam hari, dan bekerja di ruang santai akan menurunkan fokus. Buat sudut kerja khusus, meski hanya sebuah meja kecil.</p></div>`,
    category: 'productivity',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-28T11:00:00Z',
    readTime: 8,
    thumbnail: '/og/manajemen-waktu-produktivitas.webp',
    tags: getTags('Produktivitas', 'Time Management', 'Work From Home', 'Disiplin'),
    views: 13200,
  },
  {
    id: 'tutorial-menangani-klien-sulit',
    title: 'Cara Menangani Klien Sulit dan Sengketa Pembayaran dengan Profesional',
    excerpt: 'Strategi komunikasi asertif untuk menghadapi scope creep, revisi tanpa akhir, dan klien yang telat membayar tanpa merusak reputasi.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Setiap freelancer pasti akan bertemu dengan klien yang menantang. Kuncinya bukan pada menghindari mereka sepenuhnya, tetapi pada bagaimana Anda menetapkan batasan (boundaries) sejak awal dan menegakkannya dengan profesional.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Mengatasi "Scope Creep"</h3><p class="text-slate-700 dark:text-slate-300">Scope creep terjadi ketika klien meminta tambahan fitur di luar kesepakatan awal tanpa tambahan biaya. <strong>Respons yang tepat:</strong> <em>"Tentu, saya bisa menambahkan fitur tersebut. Karena ini di luar scope awal yang kita sepakati di kontrak, saya akan mengirimkan revisi penawaran untuk tambahan biaya dan waktu pengerjaannya. Apakah Anda setuju untuk lanjut?"</em></p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Menagih Pembayaran yang Tertunggak</h3><ol class="list-decimal list-inside space-y-2 text-slate-700 dark:text-slate-300"><li><strong>H-3 Jatuh Tempo:</strong> Kirim pengingat ramah. <em>"Halo, sekadar mengingatkan bahwa invoice #001 jatuh tempo pada hari Jumat."</em></li><li><strong>H+3 Jatuh Tempo:</strong> Tegas tapi sopan. <em>"Halo, saya belum menerima pembayaran untuk invoice #001. Mohon konfirmasinya apakah ada kendala?"</em></li><li><strong>H+14 Jatuh Tempo:</strong> Hentikan pekerjaan (jika ada ongoing project) dan terapkan denda keterlambatan sesuai kontrak.</li></ol><p class="text-slate-700 dark:text-slate-300 mt-4">Selalu simpan semua komunikasi melalui email atau platform resmi sebagai bukti jika sengketa meningkat.</p></div>`,
    category: 'freelance',
    difficulty: 'Lanjutan',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-27T10:00:00Z',
    readTime: 9,
    thumbnail: '/og/menangani-klien-sulit.webp',
    tags: getTags('Client Management', 'Negosiasi', 'Sengketa', 'Soft Skills'),
    views: 19800,
  },
  {
    id: 'tutorial-pajak-freelancer-spt',
    title: 'Panduan Pajak untuk Freelancer: Cara Lapor SPT Tahunan dengan Benar',
    excerpt: 'Demistifikasi perpajakan untuk pekerja lepas. Pahami PPh Final 0.5%, pengurangan biaya, dan cara mengisi e-Filing DJP Online tanpa stres.',
    content: `<div class="space-y-6"><p class="text-lg leading-relaxed">Banyak freelancer takut pada pajak karena dianggap rumit. Padahal, untuk UMKM/freelancer dengan omzet di bawah Rp 4,8 miliar per tahun, pemerintah menyediakan skema PPh Final 0,5% yang sangat sederhana.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Konsep Dasar PPh Final 0,5%</h3><p class="text-slate-700 dark:text-slate-300">Anda hanya membayar 0,5% dari <strong>total peredaran bruto (omzet)</strong>, bukan dari keuntungan bersih. Jika Anda menghasilkan Rp 100 juta dalam setahun, pajaknya hanya Rp 500 ribu. Sangat ringan.</p><h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Langkah Melapor di e-Filing DJP Online</h3><ol class="list-decimal list-inside space-y-3 text-slate-700 dark:text-slate-300"><li>Login ke <a href="https://djponline.pajak.go.id" class="text-blue-600 hover:underline">djponline.pajak.go.id</a>.</li><li>Pilih menu <strong>e-Filing</strong> > <strong>Buat SPT</strong> > <strong>Tahunan</strong> > <strong>Orang Pribadi</strong>.</li><li>Isi Formulir 1770 SS (untuk yang hanya punya penghasilan dari usaha/freelance tanpa pegawai dan omzet di bawah 600 juta).</li><li>Masukkan total omzet tahunan Anda di bagian "Peredaran Bruto". Sistem akan otomatis menghitung 0,5%-nya.</li><li>Bayar melalui kode billing (bisa via mobile banking) sebelum melapor, atau pilih opsi bayar nanti jika tenggat waktu memungkinkan.</li><li>Kirim SPT dan simpan Bukti Penerimaan Elektronik (BPE).</li></ol><div class="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800"><p class="text-sm text-emerald-800 dark:text-emerald-300"><strong>Catatan:</strong> Jika omzet Anda di bawah Rp 600 juta per tahun dan Anda tidak memiliki harta yang perlu dilaporkan secara kompleks, Anda mungkin memenuhi syarat untuk mengisi formulir yang lebih sederhana. Konsultasikan dengan KPP setempat jika ragu.</p></div></div>`,
    category: 'legalitas',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-26T13:00:00Z',
    readTime: 10,
    thumbnail: '/og/pajak-freelancer-spt-tahunan.webp',
    tags: getTags('Pajak', 'SPT Tahunan', 'e-Filing', 'Keuangan Freelance'),
    views: 14100,
  },

  {
    id: 'tutorial-wordpress-elementor',
    title: 'Tutorial Instalasi WordPress dan Konfigurasi Dasar dalam 30 Menit',
    excerpt: 'Panduan cepat setup WordPress, instalasi tema, dan plugin esensial agar website Anda siap digunakan.',
    content: `<div class="space-y-6"><p>Panduan praktis ini akan membawa Anda dari layar kosong cPanel hingga website WordPress yang fully functional. Kita akan fokus pada konfigurasi yang aman dan cepat.</p><h3 class="text-xl font-bold mt-4">Langkah Instalasi</h3><ol class="list-decimal list-inside space-y-2"><li>Login ke cPanel hosting Anda.</li><li>Cari ikon "WordPress Manager" atau "Softaculous".</li><li>Klik "Install", pilih domain, dan buat username/password admin yang kuat.</li><li>Nonaktifkan opsi "Limit Login Attempts" dari Softaculous, kita akan pakai plugin keamanan khusus nanti.</li></ol><h3 class="text-xl font-bold mt-4">Konfigurasi Wajib Pasca-Install</h3><ul class="list-disc list-inside space-y-2"><li><strong>Permalinks:</strong> Settings > Permalinks > Pilih "Post name" untuk SEO terbaik.</li><li><strong>Keamanan:</strong> Ganti URL login default (wp-admin) menggunakan plugin WPS Hide Login.</li><li><strong>Backup:</strong> Instal UpdraftPlus dan jadwalkan backup mingguan ke Google Drive.</li></ul></div>`,
    category: 'web-dev',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-25T10:00:00Z',
    readTime: 6,
    thumbnail: '/og/tutorial-wordpress-dasar.webp',
    tags: getTags('WordPress', 'CMS', 'Web Setup'),
    views: 10500,
  },
  {
    id: 'tutorial-landing-page-elementor',
    title: 'Cara Mendesain Landing Page yang Menarik Menggunakan Elementor',
    excerpt: 'Prinsip desain konversi tinggi dan tutorial drag-and-drop membuat landing page yang memikat pengunjung untuk mengambil tindakan.',
    content: `<div class="space-y-6"><p>Landing page yang baik tidak harus rumit. Ia harus memiliki satu tujuan jelas: konversi (penjualan, pendaftaran, atau download).</p><h3 class="text-xl font-bold mt-4">Struktur Landing Page Efektif</h3><ol class="list-decimal list-inside space-y-2"><li><strong>Hero Section:</strong> Headline yang kuat, sub-headline penjelas, dan tombol CTA (Call to Action) yang kontras.</li><li><strong>Problem & Solution:</strong> Jelaskan masalah yang dihadapi audiens dan bagaimana produk Anda menyelesaikannya.</li><li><strong>Social Proof:</strong> Testimoni, logo klien, atau angka pencapaian.</li><li><strong>FAQ:</strong> Jawab keberatan umum sebelum mereka bertanya.</li></ol><p class="mt-4">Di Elementor, gunakan fitur "Flexbox Container" untuk layout yang lebih responsif dan ringan dibandingkan kolom lama.</p></div>`,
    category: 'web-dev',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-24T14:00:00Z',
    readTime: 8,
    thumbnail: '/og/desain-landing-page-elementor.webp',
    tags: getTags('Elementor', 'Landing Page', 'UI/UX', 'Konversi'),
    views: 13400,
  },
  {
    id: 'tutorial-website-portofolio',
    title: 'Cara Membuat Website Portofolio Profesional untuk Freelancer',
    excerpt: 'Bangun personal branding Anda. Studi kasus struktur portofolio yang berhasil menarik klien bernilai tinggi.',
    content: `<div class="space-y-6"><p>Portofolio bukan galeri semua karya Anda. Ia adalah kurasi terbaik yang membuktikan Anda bisa menyelesaikan masalah klien.</p><h3 class="text-xl font-bold mt-4">Halaman Wajib dalam Portofolio</h3><ul class="list-disc list-inside space-y-2"><li><strong>Home:</strong> Value proposition yang jelas dalam 3 detik pertama.</li><li><strong>About:</strong> Cerita di balik keahlian Anda (bukan sekadar daftar skill teknis).</li><li><strong>Work/Projects:</strong> Gunakan format Studi Kasus: Tantangan > Solusi > Hasil (dengan angka).</li><li><strong>Contact:</strong> Formulir yang sederhana dan link ke LinkedIn/WhatsApp.</li></ul><p class="mt-4">Gunakan platform seperti Webflow, Framer, atau WordPress dengan tema minimalis untuk hasil terbaik.</p></div>`,
    category: 'web-dev',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-23T09:00:00Z',
    readTime: 7,
    thumbnail: '/og/website-portofolio-profesional.webp',
    tags: getTags('Portofolio', 'Personal Branding', 'Web Design'),
    views: 11800,
  },
  {
    id: 'tutorial-keamanan-website',
    title: 'Panduan Keamanan Website: SSL, Backup, dan Proteksi dari Hacker',
    excerpt: 'Langkah-langkah esensial mengamankan website WordPress dari serangan brute force, malware, dan kehilangan data.',
    content: `<div class="space-y-6"><p>Keamanan website adalah lapisan, bukan satu fitur tunggal. Terapkan strategi "Defense in Depth".</p><h3 class="text-xl font-bold mt-4">Checklist Keamanan Wajib</h3><ul class="list-disc list-inside space-y-2"><li><strong>SSL/TLS:</strong> Wajib HTTPS. Gunakan Let's Encrypt (gratis) atau Cloudflare.</li><li><strong>Autentikasi:</strong> Aktifkan 2FA (Two-Factor Authentication) untuk semua akun admin.</li><li><strong>Limit Login:</strong> Instal plugin untuk memblokir IP setelah 3-5 kali percobaan login gagal.</li><li><strong>Update Rutin:</strong> Selalu update core WordPress, tema, dan plugin. Hapus plugin yang tidak aktif.</li><li><strong>Backup 3-2-1:</strong> 3 salinan data, di 2 media berbeda, 1 di lokasi offsite (cloud).</li></ul></div>`,
    category: 'web-dev',
    difficulty: 'Lanjutan',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-22T11:00:00Z',
    readTime: 9,
    thumbnail: '/og/keamanan-website-ssl-backup.webp',
    tags: getTags('Cybersecurity', 'WordPress Security', 'Backup', 'SSL'),
    views: 15200,
  },
  {
    id: 'tutorial-izin-usaha-mikro',
    title: 'Cara Mengurus Izin Usaha Mikro (IUM) di Kelurahan/Setempat',
    excerpt: 'Alternatif legalitas sederhana bagi usaha skala sangat kecil yang belum membutuhkan NIB penuh, melalui pemerintah setempat.',
    content: `<div class="space-y-6"><p>Bagi usaha mikro yang baru dirintis dari rumah, Izin Usaha Mikro (IUM) dari kelurahan/desa bisa menjadi langkah awal legalitas yang mudah dan gratis.</p><h3 class="text-xl font-bold mt-4">Syarat Umum Pengurusan IUM</h3><ul class="list-disc list-inside space-y-2"><li>Fotokopi KTP pemohon.</li><li>Fotokopi KK (Kartu Keluarga).</li><li>Pas foto terbaru (biasanya 3x4 atau 4x6).</li><li>Surat Keterangan Domisili Usaha dari RT/RW setempat.</li><li>Sketsa lokasi usaha sederhana.</li></ul><p class="mt-4">Proses ini biasanya memakan waktu 1-3 hari kerja dan gratis (bebas pungutan liar). Namun, ingat bahwa IUM memiliki cakupan yang lebih terbatas dibandingkan NIB dari OSS.</p></div>`,
    category: 'legalitas',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-21T10:00:00Z',
    readTime: 5,
    thumbnail: '/og/cara-urus-izin-usaha-mikro.webp',
    tags: getTags('IUM', 'Legalitas UMKM', 'Perizinan'),
    views: 8900,
  },
  {
    id: 'tutorial-mendirikan-cv-pt',
    title: 'Langkah-langkah Mendirikan CV atau PT untuk Bisnis Digital',
    excerpt: 'Kapan saatnya beralih dari perorangan ke badan usaha? Panduan perbandingan, biaya, dan proses pendirian CV/PT.',
    content: `<div class="space-y-6"><p>Memilih antara CV (Commanditaire Vennootschap) dan PT (Perseroan Terbatas) adalah keputusan strategis yang memengaruhi pajak, tanggung jawab hukum, dan kemampuan mencari investasi.</p><h3 class="text-xl font-bold mt-4">CV vs PT: Perbandingan Singkat</h3><div class="overflow-x-auto"><table class="min-w-full text-sm text-left"><thead class="bg-slate-100 dark:bg-slate-800"><tr><th class="p-2">Aspek</th><th class="p-2">CV</th><th class="p-2">PT</th></tr></thead><tbody><tr><td class="p-2 border-b dark:border-slate-700">Modal</td><td class="p-2 border-b dark:border-slate-700">Tidak ada minimum</td><td class="p-2 border-b dark:border-slate-700">Min. Rp 50 Juta (disetor 25%)</td></tr><tr><td class="p-2 border-b dark:border-slate-700">Tanggung Jawab</td><td class="p-2 border-b dark:border-slate-700">Sekutu Aktif (Pribadi)</td><td class="p-2 border-b dark:border-slate-700">Terbatas pada modal</td></tr><tr><td class="p-2 border-b dark:border-slate-700">Biaya Pendirian</td><td class="p-2 border-b dark:border-slate-700">Lebih Murah (Rp 2-5 Juta)</td><td class="p-2 border-b dark:border-slate-700">Lebih Mahal (Rp 5-10 Juta)</td></tr></tbody></table></div><p class="mt-4">Untuk bisnis digital yang menargetkan klien korporat besar atau tender pemerintah, PT lebih disarankan karena kredibilitas yang lebih tinggi.</p></div>`,
    category: 'legalitas',
    difficulty: 'Lanjutan',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-20T13:00:00Z',
    readTime: 10,
    thumbnail: '/og/mendirikan-cv-pt-digital.webp',
    tags: getTags('CV', 'PT', 'Badan Usaha', 'Investasi'),
    views: 12600,
  },
  {
    id: 'tutorial-tools-produktivitas',
    title: '5 Tools Produktivitas Wajib yang Harus Dimiliki Freelancer',
    excerpt: 'Rekomendasi perangkat lunak untuk manajemen tugas, komunikasi, dan penagihan yang akan menghemat waktu Anda berjam-jam setiap minggu.',
    content: `<div class="space-y-6"><p>Teknologi adalah pengungkit (leverage) terbaik bagi freelancer. Berikut adalah stack teknologi yang direkomendasikan:</p><ol class="list-decimal list-inside space-y-3"><li><strong>Notion atau Trello:</strong> Untuk manajemen proyek dan pelacakan status tugas (Kanban board).</li><li><strong>Calendly:</strong> Menghilangkan back-and-forth email untuk menjadwalkan meeting dengan klien.</li><li><strong>Wave Apps atau Jurnal:</strong> Untuk membuat invoice profesional dan melacak pemasukan/pengeluaran.</li><li><strong>Grammarly:</strong> Memastikan komunikasi tertulis (email, proposal) bebas dari kesalahan tata bahasa.</li><li><strong>Google Drive/Dropbox:</strong> Penyimpanan cloud terstruktur untuk asset klien dan kontrak.</li></ol></div>`,
    category: 'productivity',
    difficulty: 'Pemula',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-19T09:00:00Z',
    readTime: 6,
    thumbnail: '/og/tools-produktivitas-freelancer.webp',
    tags: getTags('Tools', 'Aplikasi', 'Efisiensi', 'Software'),
    views: 17300,
  },
  {
    id: 'tutorial-membangun-networking',
    title: 'Cara Membangun Networking yang Menghasilkan Klien untuk Freelancer',
    excerpt: 'Strategi membangun hubungan profesional yang otentik di LinkedIn dan komunitas, bukan sekadar spamming kartu nama.',
    content: `<div class="space-y-6"><p>Networking bukan tentang "apa yang bisa saya dapatkan dari orang ini", melainkan "bagaimana saya bisa memberikan nilai dulu".</p><h3 class="text-xl font-bold mt-4">Strategi Networking Modern</h3><ul class="list-disc list-inside space-y-2"><li><strong>Beri Sebelum Meminta:</strong> Bagikan sumber daya gratis, berikan feedback konstruktif di postingan orang lain, atau perkenalkan dua orang yang saling membutuhkan.</li><li><strong>Spesifik di LinkedIn:</strong> Jangan kirim pesan "Halo, saya freelance web designer". Kirimkan: "Halo [Nama], saya lihat perusahaan Anda baru saja meluncurkan fitur X. Saya punya ide kecil bagaimana UI-nya bisa ditingkatkan untuk konversi yang lebih baik. Boleh saya kirimkan mockup singkatnya?"</li><li><strong>Ikut Komunitas Niche:</strong> Bergabunglah di Slack/Discord komunitas industri target klien Anda, bukan hanya komunitas sesama freelancer.</li></ul></div>`,
    category: 'freelance',
    difficulty: 'Menengah',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-18T11:00:00Z',
    readTime: 8,
    thumbnail: '/og/networking-freelancer-klien.webp',
    tags: getTags('Networking', 'LinkedIn', 'Komunitas', 'B2B'),
    views: 14900,
  },
  {
    id: 'tutorial-skalakan-bisnis-agensi',
    title: 'Dari Freelancer ke Agensi: Cara Menskalakan Bisnis Jasa Anda',
    excerpt: 'Tanda-tanda Anda siap berkembang, cara merekrut sub-kontraktor pertama, dan membangun SOP agar bisnis bisa berjalan tanpa Anda.',
    content: `<div class="space-y-6"><p>Ada batas berapa banyak yang bisa dikerjakan satu orang. Menskalakan berarti beralih dari "menjual waktu" menjadi "menjual sistem dan hasil tim".</p><h3 class="text-xl font-bold mt-4">Langkah Transisi ke Agensi</h3><ol class="list-decimal list-inside space-y-2"><li><strong>Standarisasi (SOP):</strong> Dokumentasikan setiap proses yang Anda lakukan berulang kali. Ini akan menjadi manual pelatihan untuk tim baru.</li><li><strong>Delegasi:</strong> Mulai dengan merekrut asisten virtual atau spesialis lepas untuk tugas yang bukan merupakan "zone of genius" Anda (misal: admin, QA testing).</li><li><strong>Fokus pada Sales:</strong> Sebagai pemilik agensi, peran utama Anda bergeser dari eksekutor menjadi pengambil keputusan dan pencari klien baru.</li></ol></div>`,
    category: 'freelance',
    difficulty: 'Lanjutan',
    author: 'Rizelwinhaner',
    editedBy: '@rizelwinhaner',
    publishedAt: '2026-08-17T14:00:00Z',
    readTime: 11,
    thumbnail: '/og/skalakan-freelance-jadi-agensi.webp',
    tags: getTags('Scaling', 'Agensi', 'Manajemen Tim', 'SOP'),
    views: 10200,
  }
];