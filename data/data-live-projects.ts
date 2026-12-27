// data/data-live-projects.ts

export interface LiveProject {
  id: string;
  name: string;
  slug: string;
  url: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  price: string;
  priceValue: number;
  priceNote: string;
  status: 'Available' | 'Sold' | 'Reserved';
  productId: string;
  techStack: string[];
  features: string[];
  specifications: {
    pages: string;
    hosting: string;
    domain: string;
    database: string;
    cms: string;
    ssl: string;
    support: string;
    delivery: string;
  };
  targetAudience: string[];
  benefits: string[];
  demoInfo: {
    description: string;
    highlights: string[];
  };
  faq: { question: string; answer: string }[];
}

export const liveProjects: LiveProject[] = [
  {
    id: 'lp-1',
    name: 'Defense Studio - Creative Agency',
    slug: 'defense-studio-creative',
    url: 'https://defensestudio.vercel.app/',
    category: 'Creative Studio',
    description: 'Website portofolio studio kreatif dengan editor interaktif, dark aesthetic modern, dan animasi smooth. Dilengkapi dashboard manajemen konten.',
    fullDescription: `
      Defense Studio adalah website portofolio premium untuk studio kreatif, agency desain, atau creative professional. 
      Website ini dibangun dengan teknologi modern TanStack Start dan Supabase untuk performa maksimal.
      
      Fitur unggulan termasuk visual editor untuk update konten, dashboard admin untuk manajemen project, 
      dan galeri interaktif dengan filter kategori. Desain dark mode yang elegan dengan animasi smooth 
      memberikan pengalaman browsing yang memorable bagi pengunjung.
      
      Cocok untuk: Studio desain grafis, fotografi, video production, digital agency, atau creative freelancer 
      yang ingin menampilkan karya dengan cara yang profesional dan modern.
    `,
    image: '/assets/def.png',
    gallery: [
      '/assets/def1.png',
      '/assets/def2.png',
      '/assets/def3.png',
      '/assets/def4.png',
      '/assets/def5.png',
      '/assets/def6.png',
      '/assets/def7.png'
    ],
    price: 'Rp 800.000',
    priceValue: 800000,
    priceNote: 'Belum termasuk domain (.com/.id)',
    status: 'Available',
    productId: 'business-pro',
    techStack: [
      'TanStack Start',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Vercel Hosting'
    ],
    features: [
      '10+ halaman website (Home, About, Services, Portfolio, Contact, Blog)',
      'Dark mode design dengan animasi smooth',
      'Portfolio gallery dengan filter kategori & search',
      'Visual editor untuk update konten (no coding)',
      'Dashboard admin untuk manajemen project',
      'Contact form dengan email notification',
      'SEO optimization & meta tags',
      'Responsive mobile & desktop (100%)',
      'Fast loading (<2 detik)',
      'SSL certificate gratis',
      'Database Supabase (unlimited storage)',
      'Image optimization otomatis',
    ],
    specifications: {
      pages: '10-15 halaman custom',
      hosting: 'Vercel Pro (unlimited bandwidth)',
      domain: 'Domain .com atau .id (terpisah)',
      database: 'Supabase PostgreSQL (500MB)',
      cms: 'Custom CMS dengan visual editor',
      ssl: 'Let\'s Encrypt (auto-renewal)',
      support: 'Email & WhatsApp (30 hari)',
      delivery: '7-10 hari kerja'
    },
    targetAudience: [
      'Studio desain grafis & branding',
      'Fotografi & videografi',
      'Digital marketing agency',
      'Creative freelancer',
      'UI/UX design studio',
      'Content creator agency'
    ],
    benefits: [
      'Tampil profesional di depan klien',
      'Update portfolio sendiri tanpa coding',
      'Loading cepat untuk SEO ranking',
      'Mobile-friendly untuk semua device',
      'Dashboard untuk track project',
      'Form inquiry langsung ke email/WA'
    ],
    demoInfo: {
      description: 'Website ini menampilkan portfolio studio dengan navigasi smooth, animasi entrance yang elegan, dan gallery project yang interaktif. Fitur editor memungkinkan update konten real-time tanpa deploy ulang.',
      highlights: [
        'Homepage dengan hero section video background',
        'Portfolio grid dengan lazy loading',
        'Project detail page dengan gallery',
        'About page dengan team section',
        'Services page dengan pricing',
        'Contact page dengan map integration',
        'Blog/News section',
        'Admin dashboard untuk CMS'
      ]
    },
    faq: [
      {
        question: 'Apakah bisa update konten sendiri?',
        answer: 'Ya! Website ini dilengkapi visual editor dan dashboard admin. Anda bisa update portfolio, text, gambar, dan project tanpa perlu coding.'
      },
      {
        question: 'Berapa lama proses pembuatan?',
        answer: 'Normalnya 7-10 hari kerja setelah semua materi (foto, text, logo) diterima. Bisa lebih cepat untuk desain yang simple.'
      },
      {
        question: 'Apakah termasuk hosting dan domain?',
        answer: 'Harga sudah termasuk hosting di Vercel selama 1 tahun. Domain (.com/.id) dijual terpisah sekitar Rp 150.000-200.000/tahun.'
      },
      {
        question: 'Bisa request fitur tambahan?',
        answer: 'Tentu! Fitur tambahan seperti e-commerce, booking system, atau membership bisa ditambahkan dengan biaya sesuai kompleksitas.'
      },
      {
        question: 'Apakah ada garansi?',
        answer: 'Ya, ada garansi 30 hari untuk bug fix dan error setelah launch. Support via WhatsApp & email selama masa garansi.'
      }
    ]
  },
  {
    id: 'lp-2',
    name: 'Rizelwinhaner - CV & Portfolio',
    slug: 'rizelwin-cv-portfolio',
    url: 'https://rizelwinhaner.vercel.app/',
    category: 'Personal Portfolio',
    description: 'Website personal branding profesional dengan CV builder, portfolio projects, dan contact form. Perfect untuk freelancer dan profesional.',
    fullDescription: `
      Rizel Winhaner adalah website personal branding dan CV online yang modern dan profesional. 
      Dibangun dengan teknologi TanStack Start untuk performa optimal dan SEO yang baik.
      
      Website ini dilengkapi dengan CV builder yang memungkinkan Anda membuat dan download CV 
      dalam format PDF, portfolio projects yang terorganisir, dan contact form untuk inquiry.
      Desain yang clean dan minimalis membuat konten Anda menjadi fokus utama.
      
      Cocok untuk: Fresh graduate, profesional, freelancer, developer, designer, atau siapa saja 
      yang ingin membangun personal branding yang kuat di dunia digital.
    `,
    image: '/assets/per.png',
    gallery: [
      '/assets/per1.png',
      '/assets/per2.png',
      '/assets/per3.png',
      '/assets/per4.png',
      '/assets/per5.png',
      '/assets/per6.png'
    ],
    price: 'Rp 350.000',
    priceValue: 350000,
    priceNote: 'Belum termasuk domain (.my.id/.com)',
    status: 'Available',
    productId: 'starter-business',
    techStack: [
      'TanStack Start',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Supabase Auth',
      'Vercel Hosting'
    ],
    features: [
      'Single page website (smooth scroll sections)',
      'CV builder dengan template profesional',
      'Download CV dalam format PDF',
      'Portfolio projects showcase',
      'Skills & experience timeline',
      'Contact form dengan validation',
      'Social media integration',
      'Responsive mobile & desktop',
      'Fast loading (<1.5 detik)',
      'SEO optimization',
      'Dark/Light mode toggle',
      'Supabase authentication (optional)',
    ],
    specifications: {
      pages: '1 halaman (multiple sections)',
      hosting: 'Vercel (unlimited bandwidth)',
      domain: 'Domain .my.id atau .com (terpisah)',
      database: 'Supabase (free tier)',
      cms: 'Static content (editable via code)',
      ssl: 'Let\'s Encrypt (gratis)',
      support: 'Email & WhatsApp (14 hari)',
      delivery: '3-5 hari kerja'
    },
    targetAudience: [
      'Fresh graduate mencari kerja',
      'Freelancer (developer, designer, writer)',
      'Profesional yang ingin personal branding',
      'Student dengan project portfolio',
      'Consultant & coach',
      'Content creator'
    ],
    benefits: [
      'Tampil profesional di mata recruiter',
      'CV bisa di-download langsung',
      'Portfolio terorganisir dengan baik',
      'Mudah di-share ke social media',
      'SEO-friendly untuk Google search',
      'Form contact untuk client inquiry'
    ],
    demoInfo: {
      description: 'Website personal branding dengan sections: Hero, About, Skills, Experience, Portfolio, dan Contact. CV builder terintegrasi memungkinkan visitor membuat CV mereka sendiri.',
      highlights: [
        'Hero section dengan photo & tagline',
        'About section dengan bio',
        'Skills section dengan progress bars',
        'Experience timeline (education & work)',
        'Portfolio grid dengan project details',
        'CV builder dengan 3 template pilihan',
        'PDF export untuk CV',
        'Contact form dengan email notification'
      ]
    },
    faq: [
      {
        question: 'Apakah bisa edit konten sendiri?',
        answer: 'Untuk perubahan minor (text, foto) bisa dilakukan sendiri. Untuk perubahan besar, ada biaya tambahan atau bisa belajar cara edit via GitHub.'
      },
      {
        question: 'Berapa lama proses pembuatan?',
        answer: 'Normalnya 3-5 hari kerja setelah data (CV, foto, project) diterima. Bisa lebih cepat jika data sudah lengkap.'
      },
      {
        question: 'Apakah CV builder bisa digunakan pengunjung?',
        answer: 'Ya! Pengunjung website bisa membuat CV mereka sendiri menggunakan template yang tersedia dan download dalam format PDF.'
      },
      {
        question: 'Apakah termasuk email bisnis?',
        answer: 'Tidak include. Jika ingin email bisnis (nama@domain.com), bisa ditambahkan dengan biaya sekitar Rp 50.000/bulan (Google Workspace) atau gratis (Zoho Mail).'
      },
      {
        question: 'Bisa ganti template nanti?',
        answer: 'Bisa! Template CV bisa diganti atau ditambah. Ada biaya tambahan sekitar Rp 200.000-500.000 tergantung kompleksitas template baru.'
      }
    ]
  }
];

export const getLiveProjectBySlug = (slug: string): LiveProject | undefined => {
  return liveProjects.find(project => project.slug === slug);
};

export const getAvailableLiveProjects = (): LiveProject[] => {
  return liveProjects.filter(project => project.status === 'Available');
};

export const getLiveProjectCategory = (category: string): LiveProject[] => {
  return liveProjects.filter(project => project.category === category);
};