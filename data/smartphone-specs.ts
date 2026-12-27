// data/device-specs.ts

export type DeviceCategory = 'smartphone' | 'laptop' | 'pc' | 'tablet' | 'handheld';

export type DeviceBrand =
  | 'Xiaomi'
  | 'Samsung'
  | 'Apple'
  | 'Infinix'
  | 'iQOO'
  | 'OPPO'
  | 'Vivo'
  | 'Realme'
  | 'ASUS'
  | 'Lenovo'
  | 'Acer'
  | 'Minisforum'
  | 'Valve';

export type CategoryBadge =
  | 'gaming'
  | 'kamera'
  | 'murah'
  | 'flagship'
  | 'baterai'
  | 'produktivitas'
  | 'content-creator'
  | 'ultralight'
  | 'workstation'
  | 'compact';

export interface DeviceSpec {
  id: string;
  slug: string;
  name: string;
  deviceType: DeviceCategory;
  brand: DeviceBrand;
  releaseYear: number;
  priceEstimate: number;
  priceFormatted: string;
  categoryBadges: CategoryBadge[];
  ratingScore: number;
  benchmarkScore?: {
    antutu?: string;
    cinebenchR23Multi?: string;
    timespyGraphics?: string;
    geekbench6Single?: string;
    geekbench6Multi?: string;
  };
  image: string;
  buyUrl: string;
  affiliatePlatform: 'Tokopedia Resmi' | 'Shopee Mall' | 'Official Store';
  tagline: string;
  specs: {
    display: string;
    processor: string;
    ramStorage: string;
    cameraAudio?: string;
    batteryPower: string;
    os: string;
    connectivityPorts: string;
    coolingDimensions?: string;
  };
  technicianVerdict: {
    pros: string[];
    cons: string[];
    durabilityScore: string;
    repairabilityNote: string;
  };
}

export const DEVICE_SPECS: DeviceSpec[] = [

  {
    id: 'iqoo-13-5g',
    slug: 'iqoo-13-5g-snapdragon-8-elite',
    name: 'iQOO 13 5G (16GB / 512GB)',
    deviceType: 'smartphone',
    brand: 'iQOO',
    releaseYear: 2025,
    priceEstimate: 9999000,
    priceFormatted: 'Rp 9.999.000',
    categoryBadges: ['gaming', 'flagship'],
    ratingScore: 9.6,
    benchmarkScore: { antutu: '3.150.000+ (v10)' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/64ea677dbfd3407183501c4b120f082f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BTSa5am1SH-oEE0z/',
    affiliatePlatform: 'Official Store',
    tagline: 'Raja HP Gaming Flagship: Snapdragon 8 Elite & Layar 144Hz 2K LTPO AMOLED',
    specs: {
      display: '6.82" 2K (3168x1440) 144Hz LTPO AMOLED, 4500 nits peak, 2592Hz PWM dimming, HDR10+',
      processor: 'Qualcomm Snapdragon 8 Elite (3nm TSMC Oryon V2) + Coprocessor Gaming Q2',
      ramStorage: '16GB LPDDR5X Ultra (9600Mbps) / 512GB UFS 4.0',
      cameraAudio: '50MP Sony IMX921 OIS + 50MP Telephoto 2x OIS + 50MP Ultrawide | Stereo Monster Audio Dual AMP',
      batteryPower: '6150 mAh Silicon-Carbon Anode, 120W FlashCharge Dual-Cell',
      os: 'OriginOS 5 / Funtouch OS 15 (Android 15)',
      connectivityPorts: 'Dual SIM 5G, Wi-Fi 7 (320MHz), Bluetooth 5.4, NFC Multifungsi, USB-C 3.2 Gen 1',
      coolingDimensions: '7000mm² Vapor Chamber 3D Ice Dome, ketebalan 7.99mm, bobot 207g',
    },
    technicianVerdict: {
      pros: [
        'Disipasi termal sangat stabil di sesi rendering berat berkat dual-layer graphite + 7000mm² VC',
        'Frame aluminium CNC presisi tinggi dengan sertifikasi IP68/IP69 tahan semprotan uap panas',
        'Baterai silikon-karbon tahan hingga 1.600 siklus charge penuh (>80% kapasitas sisa)',
      ],
      cons: ['Tidak ada port 3.5mm jack', 'Sensor telephoto terbatas hanya di optical zoom 2x'],
      durabilityScore: '9.5 / 10',
      repairabilityNote: 'Kabel pita fleksibel modular dan motherboard sub-board terisolasi, memudahkan servis ganti konektor type-C.',
    },
  },
  {
    id: 'iphone-16-pro-max',
    slug: 'iphone-16-pro-max-titanium',
    name: 'Apple iPhone 16 Pro Max (256GB / Natural Titanium)',
    deviceType: 'smartphone',
    brand: 'Apple',
    releaseYear: 2024,
    priceEstimate: 23999000,
    priceFormatted: 'Rp 23.999.000',
    categoryBadges: ['kamera', 'flagship', 'baterai', 'content-creator'],
    ratingScore: 9.7,
    benchmarkScore: { antutu: '1.950.000 (iOS)', geekbench6Single: '3420', geekbench6Multi: '8490' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/a1f4e7871ab04cdc86ce1fa94ade434d~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BTAkKtfR6F-bv2oX/',
    affiliatePlatform: 'Official Store',
    tagline: 'Puncak Videografi Sinematik: 4K 120fps Dolby Vision & Chipset Apple A18 Pro',
    specs: {
      display: '6.9" Super Retina XDR OLED, ProMotion 1-120Hz, Always-On, 2000 nits, Ceramic Shield Gen 2',
      processor: 'Apple A18 Pro (3nm N3E, 6-core CPU, 6-core GPU Hardware Ray Tracing, 16-core NPU)',
      ramStorage: '8GB LPDDR5X / 256GB NVMe',
      cameraAudio: '48MP Fusion OIS Sensor-Shift + 48MP Ultrawide Macro + 12MP 5x Tetraprism Periscope Telephoto | 4 Studio Mic',
      batteryPower: '4685 mAh Steel Casing Battery, 30W Wired, 25W MagSafe Qi2',
      os: 'iOS 18 dengan Apple Intelligence',
      connectivityPorts: '5G Sub-6, Wi-Fi 7, Bluetooth 5.3, Ultra Wideband Gen 2, USB-C 3.2 Gen 2 (10Gbps DisplayPort)',
      coolingDimensions: 'Internal Graphene Substructure on Aluminium Chassis, 227g, tebal 8.25mm',
    },
    technicianVerdict: {
      pros: [
        'Desain internal dual-entry memungkinkan pembongkaran kaca belakang tanpa harus melepas layar utama',
        'Casing baterai menggunakan plat baja membantu transfer panas sekaligus mencegah baterai kembung mendadak',
        'Tombol Camera Control mekanis-kapasitif dilapisi kaca safir tahan goresan harian',
      ],
      cons: ['Biaya spare part resmi sensor FaceID dan layar TrueDepth sangat mahal', 'Pengisian daya kabel mentok di ~30W'],
      durabilityScore: '9.8 / 10',
      repairabilityNote: 'Software pairing Apple Configurator masih diperlukan saat penggantian sensor kamera dan display.',
    },
  },
  {
    id: 'samsung-galaxy-s25-ultra',
    slug: 'samsung-galaxy-s25-ultra-ai',
    name: 'Samsung Galaxy S25 Ultra 5G (12GB / 512GB)',
    deviceType: 'smartphone',
    brand: 'Samsung',
    releaseYear: 2025,
    priceEstimate: 22999000,
    priceFormatted: 'Rp 22.999.000',
    categoryBadges: ['kamera', 'flagship', 'produktivitas'],
    ratingScore: 9.6,
    benchmarkScore: { antutu: '3.100.000+ (v10)', geekbench6Single: '3200', geekbench6Multi: '9900' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/64ea677dbfd3407183501c4b120f082f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BTSa5am1SH-oEE0z/',
    affiliatePlatform: 'Official Store',
    tagline: 'Flagship Produktivitas Tanpa Kompromi: S-Pen Terintegrasi & Gorilla Armor Anti-Reflektif',
    specs: {
      display: '6.8" Dynamic AMOLED 2X QHD+, 1-120Hz LTPO, 2600 nits, Kaca Corning Gorilla Armor Anti-Pantulan',
      processor: 'Snapdragon 8 Elite for Galaxy (Overclocked Oryon Prime Cores 4.47GHz)',
      ramStorage: '12GB LPDDR5X / 512GB UFS 4.0',
      cameraAudio: '200MP ISOCELL HP2 OIS + 50MP Periscope 5x OIS + 50MP Ultrawide + 10MP Tele 3x | Stereo AKG Tuned',
      batteryPower: '5000 mAh Dual-IC, 45W Fast Charging 2.0 + 15W Wireless + Wireless PowerShare',
      os: 'One UI 7 (Android 15, jaminan pembaruan 7 tahun OS & Security)',
      connectivityPorts: '5G Dual SIM + Dual eSIM, Wi-Fi 7, Bluetooth 5.4, UWB, Samsung DeX Desktop Mode via USB-C 3.2',
      coolingDimensions: 'Titanium Frame dengan vapor chamber 1.9x lebih luas dari pendahulunya, 219g',
    },
    technicianVerdict: {
      pros: [
        'Lapisan layar Gorilla Armor memangkas pantulan silau matahari hingga 75%, sangat nyaman di luar ruangan',
        'Dukungan suku cadang mandiri (Samsung Self-Repair) dengan panduan baut dan skema resmi',
        'Daya tahan frame titanium sangat kokoh terhadap torsi dan tekukan bending test',
      ],
      cons: ['Ketiadaan slot microSD untuk ekspansi', 'Kecepatan pengisian 45W tertinggal dibanding rival Tiongkok'],
      durabilityScore: '9.6 / 10',
      repairabilityNote: 'Baterai dilengkapi adhesive pull-tab resmi memudahkan pencopotan tanpa bantuan pelarut kimia isopropyl alcohol.',
    },
  },
  {
    id: 'xiaomi-14t-pro',
    slug: 'xiaomi-14t-pro-leica-camera',
    name: 'Xiaomi 14T Pro 5G (12GB / 512GB)',
    deviceType: 'smartphone',
    brand: 'Xiaomi',
    releaseYear: 2024,
    priceEstimate: 8999000,
    priceFormatted: 'Rp 8.999.000',
    categoryBadges: ['kamera', 'gaming', 'flagship'],
    ratingScore: 9.4,
    benchmarkScore: { antutu: '2.080.000 (v10)' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/64ea677dbfd3407183501c4b120f082f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BTSa5am1SH-oEE0z/',
    affiliatePlatform: 'Tokopedia Resmi',
    tagline: 'Kamera Jernih Kaliber Profesional: Lensa Leica 50MP OIS Light Fusion 900',
    specs: {
      display: '6.67" 1.5K (2712x1220) 144Hz AMOLED, 4000 nits, 3840Hz PWM, Dolby Vision',
      processor: 'MediaTek Dimensity 9300+ (4nm All Big Core, 3.4GHz Cortex-X4)',
      ramStorage: '12GB LPDDR5X / 512GB UFS 4.0',
      cameraAudio: '50MP Light Fusion 900 OIS (Leica Summilux) + 50MP Tele 2.6x + 12MP Ultrawide | Stereo Hi-Res Audio',
      batteryPower: '5000 mAh, 120W HyperCharge (19 menit full) + 50W Wireless HyperCharge',
      os: 'Xiaomi HyperOS (Android 14 upgradeable)',
      connectivityPorts: '5G, Wi-Fi 7, NFC, IR Blaster, USB-C 2.0',
      coolingDimensions: 'Xiaomi IceLoop Cooling System dengan pemisahan gas-cair, 209g',
    },
    technicianVerdict: {
      pros: [
        'Kaca pelindung lensa kamera belakang modular mudah diganti mandiri',
        'Pengisian daya nirkabel 50W langka ditemukan pada rentang harga sub-9 juta',
        'Kualitas coating bodi tahan cipratan oli dan debu IP68',
      ],
      cons: ['Port USB masih versi 2.0 (transfer data ke PC memakan waktu)', 'Bodi samping terasa hangat saat fast charging 120W aktif'],
      durabilityScore: '9.2 / 10',
      repairabilityNote: 'Desain layout motherboard rapi dengan sekrup tipe Phillips standar tanpa sekrup pentalobe khusus.',
    },
  },
  {
    id: 'poco-x6-pro-5g',
    slug: 'poco-x6-pro-5g-gaming-beast',
    name: 'POCO X6 Pro 5G (12GB / 512GB)',
    deviceType: 'smartphone',
    brand: 'Xiaomi',
    releaseYear: 2024,
    priceEstimate: 4799000,
    priceFormatted: 'Rp 4.799.000',
    categoryBadges: ['gaming', 'murah'],
    ratingScore: 9.3,
    benchmarkScore: { antutu: '1.400.000+ (v10)' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/64ea677dbfd3407183501c4b120f082f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BTSa5am1SH-oEE0z/',
    affiliatePlatform: 'Tokopedia Resmi',
    tagline: 'Performa Gaming Rata Kanan Paling Murah: Skor Antutu 1.4 Juta di Bawah 5 Juta',
    specs: {
      display: '6.67" CrystalRes 1.5K Flow AMOLED 120Hz, 1800 nits, Dolby Vision, Gorilla Glass 5',
      processor: 'MediaTek Dimensity 8300-Ultra (4nm TSMC)',
      ramStorage: '12GB LPDDR5X / 512GB UFS 4.0 ultra-fast',
      cameraAudio: '64MP OIS + 8MP Ultrawide + 2MP Macro | Dual Speaker Dolby Atmos',
      batteryPower: '5000 mAh, 67W Turbo Charge (45 menit 100%)',
      os: 'Xiaomi HyperOS',
      connectivityPorts: '5G, Wi-Fi 6, NFC, IR Blaster, Bluetooth 5.4',
      coolingDimensions: 'LiquidCool Technology 2.0 dengan 5000mm² Stainless Steel VC, 186g',
    },
    technicianVerdict: {
      pros: [
        'Storage UFS 4.0 di kelas harga mid-range memberikan performa load game instan',
        'Pelepasan panas terdistribusi rata ke frame tanpa titik api (hotspot) terpusat',
        'Bobot tergolong ringan di 186 gram sehingga tidak melelahkan saat sesi push rank berjam-jam',
      ],
      cons: ['Back cover polikarbonat rentan baret halus jika tidak memakai casing', 'Sensor ultrawide hanya 8MP standar'],
      durabilityScore: '8.9 / 10',
      repairabilityNote: 'Backcover plastik mudah dilepas menggunakan suction cup tanpa risiko pecah seperti panel kaca.',
    },
  },
  {
    id: 'infinix-hot-50-pro-plus',
    slug: 'infinix-hot-50-pro-plus-curve',
    name: 'Infinix HOT 50 Pro+ (8GB / 256GB)',
    deviceType: 'smartphone',
    brand: 'Infinix',
    releaseYear: 2024,
    priceEstimate: 2399000,
    priceFormatted: 'Rp 2.399.000',
    categoryBadges: ['murah', 'gaming', 'baterai'],
    ratingScore: 8.9,
    benchmarkScore: { antutu: '435.000 (v10)' },
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/00a4c740a5614f20954f7b8a4b47f7f5~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    buyUrl: 'https://vt.tokopedia.com/t/ZS9BThGwfU3hB-OqEKD/',
    affiliatePlatform: 'Tokopedia Resmi',
    tagline: 'HP Desain Lengkung Termungil di Dunia: 3D Curved AMOLED 120Hz di Harga 2 Jutaan',
    specs: {
      display: '6.78" FHD+ 3D-Curved AMOLED 120Hz, 1300 nits peak, Corning Gorilla Glass',
      processor: 'MediaTek Helio G100 (6nm Octa-Core)',
      ramStorage: '8GB LPDDR4X (+8GB Extended RAM) / 256GB UFS',
      cameraAudio: '50MP Main AI Camera + 2MP Depth | Dual Speakers tuned by JBL',
      batteryPower: '5000 mAh, 33W Advanced FastCharge + Bypass Charge Support',
      os: 'XOS 14.5 (TÜV SÜD 5-Year Fluency Rating)',
      connectivityPorts: '4G LTE, Dual SIM, NFC Multifunction, USB-C OTG',
      coolingDimensions: 'Titan Armor Featherlight Body, ketebalan 6.8mm, bobot 162g',
    },
    technicianVerdict: {
      pros: [
        'Fitur Bypass Charging mengalirkan daya langsung ke motherboard tanpa memanaskan baterai',
        'Struktur rangka internal TitanWing melindungi panel lengkung dari benturan sudut',
        'Sangat tipis (6.8mm) dan ringan (162g), salah satu yang ternyaman dipegang',
      ],
      cons: ['Belum mendukung modem 5G', 'Tidak ada kamera ultrawide'],
      durabilityScore: '8.7 / 10',
      repairabilityNote: 'Papan charging sub-PCB terpisah memudahkan perbaikan jika port USB kendor akibat sering dicolok.',
    },
  },

  {
    id: 'rog-zephyrus-g16-2025',
    slug: 'asus-rog-zephyrus-g16-oled-rtx-5080',
    name: 'ASUS ROG Zephyrus G16 GU605 (Intel Core Ultra 9 / RTX 5080)',
    deviceType: 'laptop',
    brand: 'ASUS',
    releaseYear: 2025,
    priceEstimate: 45999000,
    priceFormatted: 'Rp 45.999.000',
    categoryBadges: ['gaming', 'flagship', 'content-creator', 'ultralight'],
    ratingScore: 9.8,
    benchmarkScore: {
      cinebenchR23Multi: '28.500 pts',
      timespyGraphics: '21.400 pts',
      geekbench6Multi: '16.200 pts',
    },
    image:
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Laptop Gaming Tipis Tertinggi: Layar ROG Nebula OLED 240Hz & GPU RTX Generasi Baru',
    specs: {
      display: '16.0" 2.5K (2560x1600) 240Hz 0.2ms ROG Nebula OLED, 100% DCI-P3, 500 nits, G-Sync, VESA DisplayHDR True Black 500',
      processor: 'Intel Core Ultra 9 285H (16 Cores, 24 Threads, up to 5.4GHz) + NPU Intel AI Boost (13 TOPS)',
      ramStorage: '32GB LPDDR5X 7467MHz Dual Channel (Onboard) / 2TB PCIe 4.0 NVMe M.2 SSD (Tersedia 1 slot M.2 ekstra)',
      cameraAudio: 'FHD 1080p IR Camera (Windows Hello) | 6 Speaker Audio System (Dual Force-Cancelling Woofers) Dolby Atmos',
      batteryPower: '90WHrs 4-cell Li-ion, Charger 240W Slim Adapter + Support 100W USB-C Power Delivery',
      os: 'Windows 11 Home + Office Home & Student 2024 Pre-installed',
      connectivityPorts: 'Thunderbolt 4, USB 3.2 Gen 2 Type-C (DP/PD), 2x USB 3.2 Gen 2 Type-A, HDMI 2.1 FRL, SD Express 7.0 Card Reader, Audio Combo',
      coolingDimensions: 'Chassis Aluminium CNC Unibody, ROG Intelligent Cooling Tri-Fan Vapor Chamber + Liquid Metal Thermal Grizzly, 1.85 kg, tebal 1.49 cm',
    },
    technicianVerdict: {
      pros: [
        'Sasis aluminium unibody CNC memiliki kekakuan struktur (torsional rigidity) sangat kokoh tanpa flex keyboard',
        'Sistem pendingin 3 kipas dengan liquid metal menjaga CPU di bawah 85°C saat stress test berat berkelanjutan',
        'Tersedia 2 slot M.2 NVMe memudahkan ekspansi ruang simpan game hingga total 8TB',
      ],
      cons: ['RAM tersolder penuh (LPDDR5X onboard), pengguna wajib memilih kapasitas yang cukup sejak awal beli', 'Permukaan OLED mengkilap rentan pantulan cahaya terang'],
      durabilityScore: '9.6 / 10',
      repairabilityNote: 'Bongkar sasis bawah hanya membutuhkan obeng Torx T5 standar. Kipas pendingin memiliki filter debu yang dapat dibersihkan tanpa melepas heatsink.',
    },
  },
  {
    id: 'macbook-pro-14-m4-pro',
    slug: 'apple-macbook-pro-14-m4-pro-24gb',
    name: 'Apple MacBook Pro 14" (Apple M4 Pro / 24GB / 512GB)',
    deviceType: 'laptop',
    brand: 'Apple',
    releaseYear: 2024,
    priceEstimate: 31999000,
    priceFormatted: 'Rp 31.999.000',
    categoryBadges: ['flagship', 'baterai', 'produktivitas', 'content-creator'],
    ratingScore: 9.9,
    benchmarkScore: {
      geekbench6Single: '3925 pts',
      geekbench6Multi: '22.800 pts',
      cinebenchR23Multi: '24.100 pts',
    },
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Juara Efisiensi & Daya Tahan Baterai Dunia: 24 Jam Kerja Profesional Non-Stop',
    specs: {
      display: '14.2" Liquid Retina XDR (3024x1964) ProMotion 120Hz, 1000 nits sustained, 1600 nits peak HDR, P3 Wide Color, Opsi Nano-Texture',
      processor: 'Apple M4 Pro (12-core CPU dengan 8 performance cores + 4 efficiency cores, 16-core GPU, 16-core Neural Engine, 273GB/s Memory Bandwidth)',
      ramStorage: '24GB Unified Memory terintegrasi / 512GB High-Speed SSD NVMe',
      cameraAudio: '12MP Center Stage Camera dengan dukungan Desk View | Sound System 6-speaker high-fidelity dengan force-cancelling woofers, 3 studio-quality mic',
      batteryPower: '72.4-watt-hour Lithium-Polymer, Adaptor Daya USB-C 70W / 96W Fast Charge, MagSafe 3',
      os: 'macOS Sequoia dengan Apple Intelligence',
      connectivityPorts: '3x Thunderbolt 5 (USB-C 120Gbps), HDMI 2.1 (mendukung 8K 60Hz), SDXC Card Slot, Headphone Jack 3.5mm high-impedance, MagSafe 3',
      coolingDimensions: 'Chassis 100% Recycled Aluminium, Single Active Blower Fan Silent Operation, 1.60 kg, tebal 1.55 cm',
    },
    technicianVerdict: {
      pros: [
        'Daya tahan baterai paling awet di kelasnya (hingga 22-24 jam browsing dan coding)',
        'Performa identik antara dicolok charger maupun saat berjalan murni menggunakan daya baterai',
        'Kualitas audio speaker bawaan dan mikrofon studio mengungguli hampir semua laptop Windows sekelas',
      ],
      cons: ['RAM dan SSD tersolder permanen pada papan SoC, tidak dapat di-upgrade mandiri', 'Harga kustomisasi RAM & Storage resmi Apple sangat tinggi'],
      durabilityScore: '9.9 / 10',
      repairabilityNote: 'Komponen engsel dan baterai memakai adhesive tab modern. Skema modular terpisah untuk port MagSafe dan audio jack mempermudah penggantian parsial.',
    },
  },
  {
    id: 'lenovo-legion-pro-7i-gen-9',
    slug: 'lenovo-legion-pro-7i-gen9-rtx-4080',
    name: 'Lenovo Legion Pro 7i 16" (Core i9-14900HX / RTX 4080 175W)',
    deviceType: 'laptop',
    brand: 'Lenovo',
    releaseYear: 2024,
    priceEstimate: 42999000,
    priceFormatted: 'Rp 42.999.000',
    categoryBadges: ['gaming', 'flagship', 'workstation'],
    ratingScore: 9.5,
    benchmarkScore: {
      cinebenchR23Multi: '34.200 pts',
      timespyGraphics: '19.800 pts',
    },
    image:
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Performa Raw Gaming Desktop Replacement: TGP Maksimal 175W dengan Coldfront Vapor Chamber',
    specs: {
      display: '16.0" WQXGA (2560x1600) IPS 240Hz 500 nits, 100% sRGB, VESA DisplayHDR 400, Dolby Vision, G-Sync',
      processor: 'Intel Core i9-14900HX (24 Cores / 32 Threads, up to 5.8GHz, 36MB Intel Smart Cache)',
      ramStorage: '32GB DDR5 5600MHz (2x 16GB SO-DIMM Upgradeable up to 64GB) / 1TB PCIe 4.0 NVMe SSD M.2 (2x M.2 slots)',
      cameraAudio: 'FHD 1080p dengan E-Shutter Privacy Switch | 2x 2W Harman Speakers dengan Nahimic Audio',
      batteryPower: '99.99WHr (Batas maksimal legal penerbangan), Charger 330W GaN Slim Adapter + 140W USB-C PD',
      os: 'Windows 11 Home 64-bit + Lenovo Vantage AI Engine+ (LA-2Q Chip)',
      connectivityPorts: 'Thunderbolt 4, USB-C 3.2 Gen 2 (DP/140W PD), 4x USB-A 3.2 Gen 1, HDMI 2.1, RJ-45 Gigabit LAN 2.5G, Audio Combo Jack',
      coolingDimensions: 'Legion Coldfront Vapor Chamber dengan bilah kipas 0.1mm 3D, Bobot 2.62 kg',
    },
    technicianVerdict: {
      pros: [
        'Dua slot RAM SO-DIMM dan dua slot SSD M.2 dapat di-upgrade sepenuhnya oleh pengguna',
        'Sistem manajemen daya Lenovo AI Engine mengalokasikan wattase CPU/GPU secara cerdas tanpa thermal throttling',
        'Keyboard Legion TrueStrike memiliki travel 1.5mm dengan respons feedback terbaik untuk mengetik & bermain game',
      ],
      cons: ['Bobot total mesin beserta charger 330W mencapai hampir 3.5 kg, kurang praktis untuk bepergian sering', 'Material bodi bawah masih kombinasi polikarbonat tebal'],
      durabilityScore: '9.3 / 10',
      repairabilityNote: 'Desain internal sangat disukai teknisi: semua slot upgrade dilindungi plat pelindung EMI logam yang mudah dilepas dengan baut standar PH1.',
    },
  },
  {
    id: 'acer-swift-go-14-oled',
    slug: 'acer-swift-go-14-oled-core-ultra-7',
    name: 'Acer Swift Go 14 OLED (Core Ultra 7 155H / 16GB / 1TB)',
    deviceType: 'laptop',
    brand: 'Acer',
    releaseYear: 2024,
    priceEstimate: 13999000,
    priceFormatted: 'Rp 13.999.000',
    categoryBadges: ['produktivitas', 'murah', 'ultralight', 'content-creator'],
    ratingScore: 9.1,
    benchmarkScore: { cinebenchR23Multi: '14.800 pts', geekbench6Multi: '12.400 pts' },
    image:
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Tokopedia Resmi',
    tagline: 'Laptop Produktivitas Ringan Terbaik: Layar 2.8K OLED 90Hz & Kamera 1440p QHD AI',
    specs: {
      display: '14.0" 2.8K (2880x1800) OLED 90Hz 16:10, 100% DCI-P3, 500 nits peak, VESA Certified DisplayHDR 500',
      processor: 'Intel Core Ultra 7 155H (16 Cores, 22 Threads) dengan Intel Arc Graphics terintegrasi + NPU',
      ramStorage: '16GB LPDDR5X 6400MHz Dual Channel / 1TB PCIe Gen4 NVMe SSD',
      cameraAudio: 'Webcam 1440p QHD dengan Acer PurifiedView AI & Temporal Noise Reduction | Dual Stereo Speaker DTS Audio',
      batteryPower: '65WHr Li-ion, Pengisian 100W USB-C PD Adapter',
      os: 'Windows 11 Home + Microsoft Office Home & Student 2021',
      connectivityPorts: '2x Thunderbolt 4 / USB-C, 2x USB 3.2 Gen 1 Type-A, HDMI 2.1, MicroSD Card Reader, Audio Combo Jack',
      coolingDimensions: 'Chassis Aluminium ramping 14.9mm, Dual Fan TwinAir Cooling, Bobot 1.32 kg',
    },
    technicianVerdict: {
      pros: [
        'Panel OLED 2.8K dengan akurasi warna 100% DCI-P3 di rentang harga belasan juta rupiah',
        'Kamera webcam resolusi 1440p QHD sangat jernih untuk Zoom meeting korporat dan perkuliahan',
        'Bobot sangat ringan 1.32 kg dengan portabilitas tinggi berkat adaptor charger type-C ringkas',
      ],
      cons: ['RAM onboard tidak bisa ditambah di masa depan', 'Daya tahan baterai berkurang lebih cepat saat layar menampilkan tema putih terang penuh'],
      durabilityScore: '8.9 / 10',
      repairabilityNote: 'Kipas pendingin ganda mudah dilepas untuk pembersihan debu tahunan tanpa mengganggu pasta termal CPU.',
    },
  },

  {
    id: 'minisforum-um890-pro',
    slug: 'minisforum-um890-pro-ryzen-9',
    name: 'Minisforum UM890 Pro Mini PC (Ryzen 9 8945HS / OCuLink Support)',
    deviceType: 'pc',
    brand: 'Minisforum',
    releaseYear: 2024,
    priceEstimate: 11499000,
    priceFormatted: 'Rp 11.499.000',
    categoryBadges: ['compact', 'produktivitas', 'gaming'],
    ratingScore: 9.3,
    benchmarkScore: { cinebenchR23Multi: '17.900 pts', geekbench6Multi: '13.100 pts' },
    image:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Mini PC Monster Seukuran Telapak Tangan: Port OCuLink 64Gbps untuk eGPU Gaming Eksternal',
    specs: {
      display: 'Mendukung hingga 4 Layar Sekaligus (Quad-Display: 2x HDMI 2.1 4K 120Hz + 2x USB4 8K 60Hz)',
      processor: 'AMD Ryzen 9 8945HS (8 Cores / 16 Threads, up to 5.2GHz, Zen 4, TDP 65W) + Radeon 780M RDNA3 + AMD Ryzen AI NPU (16 TOPS)',
      ramStorage: '32GB DDR5 5600MHz SODIMM (Maksimal 96GB) / 1TB M.2 2280 PCIe 4.0 SSD (Dual M.2 slot)',
      cameraAudio: 'Audio Jack 3.5mm Realtek ALC269 High Definition Audio',
      batteryPower: 'Daya DC 19V / 6.32A (Power Brick 120W) atau via 100W USB-C PD Input',
      os: 'Windows 11 Pro Berlisensi / Kompatibel Penuh Linux Ubuntu & Proxmox VE',
      connectivityPorts: '1x OCuLink Port (PCIe 4.0 x4 64Gbps), 2x USB4 40Gbps, 4x USB 3.2 Gen 2 Type-A, 2x HDMI 2.1, 2x 2.5G Intel LAN RJ45, Wi-Fi 6E, BT 5.3',
      coolingDimensions: 'Cold Wave 2.2 Cooling System dengan Liquid Metal & Kipas Khusus Pendingin RAM/SSD, Ukuran 13 x 12.7 x 6 cm (0.8 Liter), 670 gram',
    },
    technicianVerdict: {
      pros: [
        'Port OCuLink memungkinkan koneksi eGPU desktop RTX 4070/4080 dengan kehilangan performa (bottleneck) di bawah 5%',
        'Dual LAN 2.5 Gbps menjadikannya perangkat ideal untuk HomeLab server, firewall pfSense, atau virtualization node',
        'Kipas aktif pendingin khusus di bagian bawah mencegah SSD NVMe terkena thermal throttling saat transfer file gigantik',
      ],
      cons: ['Membutuhkan adaptor eksternal terpisah (bukan power supply internal)', 'Performa GPU bawaan Radeon 780M terbatas untuk game AAA resolusi 1080p medium'],
      durabilityScore: '9.4 / 10',
      repairabilityNote: 'Desain sasis tool-less: cukup buka 4 sekrup karet bawah untuk mengakses slot dual RAM SODIMM dan dual SSD M.2.',
    },
  },
  {
    id: 'apple-mac-mini-m4-pro',
    slug: 'apple-mac-mini-m4-pro-desktop',
    name: 'Apple Mac mini (M4 Pro / 24GB Unified Memory / 512GB SSD)',
    deviceType: 'pc',
    brand: 'Apple',
    releaseYear: 2024,
    priceEstimate: 21999000,
    priceFormatted: 'Rp 21.999.000',
    categoryBadges: ['compact', 'flagship', 'workstation', 'produktivitas'],
    ratingScore: 9.8,
    benchmarkScore: {
      geekbench6Single: '3940 pts',
      geekbench6Multi: '22.900 pts',
      cinebenchR23Multi: '24.300 pts',
    },
    image:
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Komputer Desktop Paling Bertenaga per Sentimeter Kubik: Thunderbolt 5 & Ukuran Super Mungil 5 Inci',
    specs: {
      display: 'Mendukung hingga 3 layar eksternal (hingga 3x 6K 60Hz atau 1x 8K 60Hz / 4K 240Hz)',
      processor: 'Apple M4 Pro (12-core CPU dengan 8 performance cores + 4 efficiency cores, 16-core GPU Hardware Ray Tracing, 16-core NPU)',
      ramStorage: '24GB Unified Memory (Bandwidth 273GB/s) / 512GB SSD Modular Board',
      cameraAudio: 'Speaker internal terintegrasi, Jack Headphone 3.5mm dengan deteksi impedansi tinggi otomatis',
      batteryPower: 'Power Supply Unit (PSU) Internal 155W (Kabel colokan langsung tanpa brick adapter luar)',
      os: 'macOS Sequoia terintegrasi Apple Intelligence',
      connectivityPorts: 'Depan: 2x USB-C 10Gbps + Jack 3.5mm; Belakang: 3x Thunderbolt 5 (hingga 120Gbps), HDMI 2.1, Gigabit Ethernet (opsi upgrade 10GbE)',
      coolingDimensions: 'Arsitektur termal inovatif: sirkulasi udara dari kisi bawah melalui heatsink tembaga, Dimensi 12.7 x 12.7 x 5.0 cm, Bobot 0.73 kg',
    },
    technicianVerdict: {
      pros: [
        'Efisiensi daya luar biasa: konsumsi daya idle hanya sekitar 4-7 Watt dan saat beban kerja penuh di bawah 90 Watt',
        'Ukuran footprint sangat kecil (12.7 cm persegi) menghemat ruang meja kerja secara dramatis',
        'Konektivitas Thunderbolt 5 membuka kecepatan transfer storage eksternal super tinggi hingga 120 Gbps',
      ],
      cons: ['Tombol daya diletakkan di bagian bawah bodi sasis (memerlukan kebiasaan mengangkat perangkat sedikit untuk menyalakan pertama kali)', 'RAM tersolder di dalam package chip'],
      durabilityScore: '9.7 / 10',
      repairabilityNote: 'Penyimpanan SSD kini menggunakan modul board terpisah (bukan tersolder langsung di motherboard utama), memberi harapan upgrade aftermarket di masa depan.',
    },
  },
  {
    id: 'custom-pc-workstation-rtx-5080',
    slug: 'custom-pc-workstation-ai-gaming-rtx5080',
    name: 'Custom Gaming & AI Workstation PC (Ryzen 7 9800X3D / RTX 5080 16GB)',
    deviceType: 'pc',
    brand: 'ASUS',
    releaseYear: 2025,
    priceEstimate: 54999000,
    priceFormatted: 'Rp 54.999.000',
    categoryBadges: ['gaming', 'workstation', 'flagship'],
    ratingScore: 9.9,
    benchmarkScore: {
      cinebenchR23Multi: '24.800 pts',
      timespyGraphics: '31.500 pts',
      geekbench6Single: '3350 pts',
    },
    image:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Mesin Gaming 4K & Deep Learning AI No. 1: Processor 3D V-Cache Terbaik & Arsitektur Blackwell',
    specs: {
      display: 'Output Multi-Monitor hingga 4 Display (3x DisplayPort 2.1a UHBR20 + 1x HDMI 2.1b)',
      processor: 'AMD Ryzen 7 9800X3D (8 Cores, 16 Threads, 3D V-Cache Generasi ke-2, Base 4.7GHz / Boost 5.2GHz) + GPU ASUS TUF GeForce RTX 5080 16GB GDDR7',
      ramStorage: '64GB (2x32GB) DDR5 6000MHz CL30 EXPO / 2TB Samsung 990 PRO Gen4 NVMe (Read 7450MB/s) + Opsi 4 slot M.2 NVMe',
      cameraAudio: 'SupremeFX ALC4080 Codec 7.1 HD Audio dengan amplifier Savitech SV3H712 terintegrasi',
      batteryPower: 'Power Supply 1000W 80+ Platinum ATX 3.1 & PCIe 5.1 Native 12V-2x6 Cable',
      os: 'Windows 11 Pro 64-bit Workstation Edition',
      connectivityPorts: 'Wi-Fi 7 Antena Q-Antenna, 2.5G Intel LAN, 2x USB4 Type-C 40Gbps, 8x USB 3.2 Gen 2, Optical S/PDIF Out',
      coolingDimensions: 'AIO Liquid Cooler 360mm Arctic Liquid Freezer III + Case Lian Li O11 Dynamic EVO RGB, 6x Intake / 3x Exhaust PWM Fans',
    },
    technicianVerdict: {
      pros: [
        'Komponen standar ATX 100% modular memudahkan penggantian, perbaikan, dan upgrade komponen hingga 10 tahun ke depan',
        'Kombinasi Ryzen 7 9800X3D dan GDDR7 memberikan frame time dan 1% low FPS paling stabil di game kompetitif',
        'Kabel power supply 12V-2x6 standar ATX 3.1 memiliki pin sensor thermal pencegah risiko soket meleleh',
      ],
      cons: ['Ukuran fisik casing besar dan memakan ruang meja kerja', 'Konsumsi daya saat gaming beban penuh mencapai 550 - 650 Watt'],
      durabilityScore: '9.9 / 10',
      repairabilityNote: 'Tingkat kemudahan servis maksimal (10/10): setiap komponen dari PSU, RAM, GPU, hingga kipas dapat dilepas dan diganti secara independen tanpa membatalkan garansi part lain.',
    },
  },


  {
    id: 'ipad-pro-13-m4',
    slug: 'apple-ipad-pro-13-m4-tandem-oled',
    name: 'Apple iPad Pro 13" (Apple M4 / 256GB / Wi-Fi)',
    deviceType: 'tablet',
    brand: 'Apple',
    releaseYear: 2024,
    priceEstimate: 23499000,
    priceFormatted: 'Rp 23.499.000',
    categoryBadges: ['flagship', 'produktivitas', 'content-creator', 'ultralight'],
    ratingScore: 9.7,
    benchmarkScore: { geekbench6Single: '3710 pts', geekbench6Multi: '14.600 pts' },
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Perangkat Apple Tertipis Sepanjang Sejarah: Ultra Retina XDR Tandem OLED & Chipset M4',
    specs: {
      display: '13.0" Tandem OLED (Dual Stack) Ultra Retina XDR (2752x2064) ProMotion 10-120Hz, 1000 nits full screen, 1600 nits peak HDR',
      processor: 'Apple M4 (9-core CPU, 10-core GPU Hardware Ray Tracing, 16-core NPU 38 TOPS)',
      ramStorage: '8GB LPDDR5X / 256GB High-Speed Flash Storage',
      cameraAudio: '12MP Wide Camera f/1.8 + LiDAR Scanner + Flash Adaptive True Tone | 4-Speaker Audio System Studio Quality',
      batteryPower: '38.99-watt-hour Li-Polymer, Pengisian Cepat 30W USB-PD',
      os: 'iPadOS 18 (Apple Intelligence, Final Cut Pro & Logic Pro iPad Edition)',
      connectivityPorts: 'Thunderbolt 3 / USB4 (hingga 40Gbps), Smart Connector untuk Magic Keyboard, Magnetic Connector untuk Apple Pencil Pro',
      coolingDimensions: 'Chassis aluminium tertipis hanya 5.1mm dengan lembaran tembaga grafite berlogo Apple untuk penyerap panas, Bobot 579 gram',
    },
    technicianVerdict: {
      pros: [
        'Teknologi Tandem OLED menumpuk dua lapisan emisi cahaya menghasilkan kontras sempurna tanpa risiko degradasi cepat',
        'Kompatibel penuh dengan Apple Pencil Pro yang memiliki sensor giroskop haptic feedback dan squeeze gesture',
        'Ketebalan hanya 5.1mm menjadikannya tablet layar besar paling nyaman dibawa beraktivitas mobile',
      ],
      cons: ['iPadOS masih membatasi multitasking penuh seperti sistem operasi macOS desktop', 'Aksesori resmi Magic Keyboard dan Apple Pencil dijual terpisah dengan harga tinggi'],
      durabilityScore: '9.0 / 10',
      repairabilityNote: 'Karena ketebalan bodi yang sangat tipis (5.1mm), proses pelepasan layar memerlukan bantalan pemanas presisi dan kehati-hatian ekstra agar rangka aluminium tidak melengkung.',
    },
  },
  {
    id: 'asus-rog-ally-x',
    slug: 'asus-rog-ally-x-handheld-gaming-pc',
    name: 'ASUS ROG Ally X (AMD Ryzen Z1 Extreme / 24GB RAM / 1TB SSD)',
    deviceType: 'handheld',
    brand: 'ASUS',
    releaseYear: 2024,
    priceEstimate: 13999000,
    priceFormatted: 'Rp 13.999.000',
    categoryBadges: ['gaming', 'baterai', 'compact'],
    ratingScore: 9.6,
    benchmarkScore: { timespyGraphics: '3.650 pts' },
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Handheld Gaming PC Windows Terbaik: Baterai Raksasa 80WHr & Slot SSD Standar M.2 2280',
    specs: {
      display: '7.0" FHD (1920x1080) 120Hz IPS-level 500 nits, 100% sRGB, AMD FreeSync Premium, Gorilla Glass Victus + Kaca Pelindung DXC Anti-Refleksi',
      processor: 'AMD Ryzen Z1 Extreme (8 Cores, 16 Threads, Zen 4, 24MB Cache, up to 5.1GHz) + RDNA 3 Graphics (12 CUs, up to 2.7GHz, 8.6 TFlops)',
      ramStorage: '24GB LPDDR5X-7500 dual-channel onboard / 1TB PCIe 4.0 NVMe M.2 2280 SSD (Ukuran desktop standar)',
      cameraAudio: 'Dual front-firing speakers dengan Dolby Atmos & Smart Amp Technology | Built-in Array Mic dengan AI Noise Canceling',
      batteryPower: '80WHr 4-cell Li-ion (Daya tahan baterai naik 2x lipat dibanding generasi awal), 65W AC Adapter USB-C PD 3.0',
      os: 'Windows 11 Home 64-bit + Armoury Crate SE 1.5 Terintegrasi',
      connectivityPorts: '1x Thunderbolt 4 / USB4 (40Gbps, DP 1.4 & PD 3.0), 1x USB 3.2 Gen 2 Type-C, Slot Kartu UHS-II MicroSD, Audio Combo Jack 3.5mm',
      coolingDimensions: 'Zero Gravity Thermal System dengan kipas ganda 77-blade yang 23% lebih kecil dan aliran udara 24% lebih baik, Ergonomic Grip, Bobot 678g',
    },
    technicianVerdict: {
      pros: [
        'Kapasitas baterai 80WHr memungkinkan bermain game AAA seperti Cyberpunk 2077 hingga 2.5 - 3 jam tanpa charger',
        'Menggunakan slot SSD ukuran standar M.2 2280 (bukan format 2230 langka), membuat upgrade SSD 4TB menjadi sangat murah dan mudah',
        'Modul joystick Hall Effect tahan drift magnetik dengan bearing yang mudah diganti modular',
      ],
      cons: ['Bobot naik menjadi 678 gram karena baterai yang berukuran dua kali lipat', 'Navigasi desktop Windows 11 di layar 7 inci terkadang membutuhkan bantuan layar sentuh'],
      durabilityScore: '9.4 / 10',
      repairabilityNote: 'Tata letak internal diperbarui total: modul joystick, baterai, kipas, dan slot SSD M.2 2280 dapat diakses langsung hanya dengan membuka 6 sekrup belakang Phillips biasa.',
    },
  },
  {
    id: 'steam-deck-oled-1tb',
    slug: 'valve-steam-deck-oled-1tb',
    name: 'Valve Steam Deck OLED (Custom AMD Sephiroth APU / 1TB NVMe)',
    deviceType: 'handheld',
    brand: 'Valve',
    releaseYear: 2023,
    priceEstimate: 11200000,
    priceFormatted: 'Rp 11.200.000',
    categoryBadges: ['gaming', 'baterai', 'compact'],
    ratingScore: 9.7,
    benchmarkScore: { timespyGraphics: '3.300 pts' },
    image:
      'https://images.unsplash.com/photo-1612287233261-754659f8c6fb?auto=format&fit=crop&w=800&q=80',
    buyUrl: 'https://tokopedia.com',
    affiliatePlatform: 'Official Store',
    tagline: 'Raja Kenyamanan Handheld Console: Layar 90Hz HDR OLED & Efisiensi Sistem SteamOS',
    specs: {
      display: '7.4" HDR OLED (1280x800) 90Hz, 1000 nits peak HDR, 600 nits SDR, 110% DCI-P3, Kaca Etched Anti-Glare Premium (khusus varian 1TB)',
      processor: 'AMD Sephiroth APU (6nm Zen 2 4-cores / 8-threads 2.4-3.5GHz, RDNA 2 8 CUs 1.6GHz, 4-15W TDP)',
      ramStorage: '16GB LPDDR5 6400MT/s onboard / 1TB High-speed NVMe SSD (M.2 2230) + Slot MicroSD UHS-I',
      cameraAudio: 'Dual Trackpads haptic feedback presisi tinggi | Stereo speakers dengan DSP terintegrasi, 3.5mm stereo headphone jack',
      batteryPower: '50WHr battery (3 - 12 jam gameplay tergantung beban game), Pengisi Daya Cepat 45W USB Type-C PD3.0',
      os: 'SteamOS 3.5 berbasis Arch Linux dengan Proton Compatibility Layer',
      connectivityPorts: 'USB-C dengan dukungan DisplayPort 1.4 (hingga 8K 60Hz atau 4K 120Hz), Wi-Fi 6E Tri-Band (2.4GHz, 5GHz, 6GHz), Bluetooth 5.3 dengan antena khusus controller',
      coolingDimensions: 'Kipas pendingin yang lebih besar dan senyap dengan heatsink tembaga baru, Bobot 640 gram',
    },
    technicianVerdict: {
      pros: [
        'Valve bermitra resmi dengan iFixit: suku cadang asli (layar, kipas, casing, tombol) dijual bebas dengan instruksi perbaikan resmi',
        'Kualitas warna dan responsivitas layar 90Hz OLED menghadirkan kualitas visual hitam pekat tanpa motion blur',
        'SteamOS sangat efisien dalam konsumsi daya baterai dan memiliki fitur sleep/resume instan terbaik',
      ],
      cons: ['Game dengan anticheat kernel-level Windows tertentu (seperti Valorant/Fortnite) memerlukan konfigurasi boot khusus', 'Slot SSD terbatas pada form-factor M.2 2230'],
      durabilityScore: '9.6 / 10',
      repairabilityNote: 'Skor reparabilitas 10/10. Desain menggunakan boss sekrup berulir logam (bukan plastik langsung), sehingga sasis tidak akan mudah dol meskipun sering dibongkar pasang.',
    },
  },
];
export type SmartphoneSpec = DeviceSpec;
export const SMARTPHONE_SPECS = DEVICE_SPECS;
