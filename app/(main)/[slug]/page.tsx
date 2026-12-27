// app/(main)/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdUnit from '@/components/ads/AdUnit';
import RelatedArticleCard from '@/components/RelatedArticleCard';
import { SafeImage } from '@/components/safe-image';
import { getArticleBySlug, getRelatedArticles, getAllArticles } from '@/lib/articles';
import { markdownToHtml } from '@/lib/markdown-to-html';
import { AnimatedMarkdown } from '@/components/AnimatedMarkdown';
import { generateFAQFromTitle } from '@/lib/utils/generateFAQFromTitle';
import { generateAuthorSchema } from '@/lib/seo/author-schema';
import { extractTagsFromContent, generateTagSchema } from '@/lib/utils/auto-tag-generator';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';
import { ShareButtons } from '@/components/ShareButtons';
import {
  MessageCircle,
  Clock,
  Calendar,
  TrendingUp,
  ArrowRight,
  Flame,
  BookOpen,
  Tag,
  FolderOpen,
  User,
  Smartphone,
  Laptop,
  Shield,
  Cpu,
  Wifi,
  ChevronRight,
  CheckCircle2,
  ShoppingBag,
  ExternalLink,
  Share2,
  HelpCircle,
  Wrench,
  AlertTriangle,
  Award,
} from 'lucide-react';
import { matchProductsToArticle, getFallbackProducts } from '@/lib/tiktok-affiliate';
import type { MatchResult } from '@/lib/tiktok-affiliate';
import type { TikTokProduct } from '@/data/tiktok-products';
import { injectAdsIntoContent } from '@/lib/utils/inject-ads';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

export function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const title = `${article.title} — Panduan & Solusi Service Semua Device | Riz.Net`;
  const description = `${article.excerpt || 'Panduan langkah demi langkah diagnosa dan perbaikan motherboard, IC power, sistem, dan hardware handphone, laptop, serta PC.'} Garansi resmi teknisi berpengalaman.`;
  const imageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || `/og/${slug}.webp`}`;

  return {
    title,
    description,
    keywords: [
      ...(article.tags || []),
      'cara benerin hp',
      'cara mengatasi hp mati total',
      'service hp profesional',
      'service laptop panggilan',
      'service laptop terdekat',
      'perbaikan motherboard mikrosolder',
      'teknisi elektronika jakarta',
    ],
    authors: [{ name: article.author || 'RizelWinhaner', url: `${BASE_URL}/author/rizelwinhaner` }],
    alternates: { canonical: `${BASE_URL}/${slug}` },
    openGraph: {
      type: 'article',
      locale: 'id_ID',
      title,
      description,
      siteName: 'Riz.Net Official - Solusi Hardware & Software',
      url: `${BASE_URL}/${slug}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Panduan Teknis: ${article.title} — Riz.Net`,
        },
      ],
      publishedTime: article.date,
      modifiedTime: article.date,
      section: 'Pusat Solusi Perbaikan Elektronika',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rizelwinhaner',
      creator: '@rizelwinhaner',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  let contentHtml = '';
  try {
    const raw = await markdownToHtml(article.content || '');
    const cleanHtml = typeof raw === 'string' ? raw : '<p>Konten tidak valid.</p>';
    contentHtml = injectAdsIntoContent(cleanHtml);
  } catch (error) {
    console.error('Error rendering markdown:', error);
    contentHtml = '<p>Maaf, konten artikel tidak dapat ditampilkan saat ini.</p>';
  }

  const ogImageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || `/og/${slug}.webp`}`;
  const autoTags = extractTagsFromContent(article.title, article.content, article.tags || [], 20);
  const tagSchema = generateTagSchema(autoTags, `${BASE_URL}/${slug}`);

  let faqs = generateFAQFromTitle(article.title, 'Perbaikan Elektronika');
  if (faqs.length === 0) {
    faqs = [
      {
        question: `Bagaimana cara memperbaiki kendala ${article.title}?`,
        answer:
          article.excerpt ||
          'Lakukan diagnosa awal mulai dari pengujian arus tegangan port cas (amperemeter), force restart, dan pemeriksaan jalur komponen VDD/VBUS.',
      },
      {
        question: 'Apakah perbaikan di Riz.Net bergaransi?',
        answer:
          'Ya, setiap pengerjaan perbaikan motherboard, penggantian IC, atau layar mendapatkan garansi pengerjaan penuh hingga 60 hari.',
      },
      {
        question: 'Berapa biaya konsultasi dan pengecekan kerusakan awal?',
        answer:
          'Konsultasi online via WhatsApp dan diagnosa awal di workshop kami 100% gratis tanpa biaya tersembunyi.',
      },
    ];
  }

  const authorSlug = (article.author || 'RizelWinhaner').toLowerCase().replace(/\s+/g, '');
  const authorSchemaData = generateAuthorSchema({
    name: article.author || 'RizelWinhaner',
    url: `${BASE_URL}/author/${authorSlug}`,
    avatarUrl: `${BASE_URL}/assets/foto-teknisi.webp`,
    bio: 'Lead Hardware & Logic Board Technician dengan sertifikasi mikrosolder elektronika.',
    expertise: ['Smartphone Logic Board Repair', 'Laptop Motherboard Repair', 'Forensic Data Recovery'],
    certifications: ['ATEI Certified', 'CompTIA A+'],
    yearsExperience: 10,
    socialLinks: {
      instagram: 'https://www.instagram.com/rizelwinhaner',
      youtube: 'https://www.youtube.com/@rizelwinhanerjr',
      facebook: 'https://www.facebook.com/Mazrizzzzz',
    },
  });

  const techArticle = {
    '@type': 'TechArticle',
    '@id': `${BASE_URL}/${slug}#article`,
    headline: article.title,
    description: article.excerpt || '',
    text: article.excerpt || '',
    datePublished: article.date,
    dateModified: article.date,
    author: { '@id': authorSchemaData['@id'] },
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Engineering & Tech Solutions',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.webp`,
      },
    },
    image: ogImageUrl,
    articleSection: 'Perbaikan Smartphone & Laptop',
    keywords: (article.tags || []).join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/${slug}` },
    proficiencyLevel: 'Expert',
    dependencies: 'Multitester, USB Power Meter, Solder Station, Blower Uap',
  };

  const howToSchema = {
    '@type': 'HowTo',
    '@id': `${BASE_URL}/${slug}#howto`,
    name: `Panduan Langkah Diagnosa: ${article.title}`,
    description: article.excerpt || 'Langkah praktis mendeteksi dan menyelesaikan kerusakan perangkat secara sistematis.',
    totalTime: 'PT15M',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Tahap 1: Pengujian Arus & Daya Listrik',
        text: 'Hubungkan kabel charger dengan USB Amperemeter. Amati apakah arus statis 0.00A (jalur putus) atau melonjak tidak wajar (indikasi short).',
        url: `${BASE_URL}/${slug}#diagnosa-tahap-1`,
      },
      {
        '@type': 'HowToStep',
        name: 'Tahap 2: Reset Siklus Daya (Power Cycle)',
        text: 'Lakukan pemutusan aliran daya baterai secara aman atau tahan kombinasi tombol Power + Volume Bawah selama minimal 15 detik.',
        url: `${BASE_URL}/${slug}#diagnosa-tahap-2`,
      },
      {
        '@type': 'HowToStep',
        name: 'Tahap 3: Pemeriksaan Titik Ukur Tegangan (Test Point)',
        text: 'Buka diagram skematik perangkat, cek tegangan resistansi jalur VDD_MAIN dan VREG apakah mengalami hubungan arus pendek ke ground.',
        url: `${BASE_URL}/${slug}#diagnosa-tahap-3`,
      },
    ],
  };

  const faqPage = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Panduan Teknis',
        item: `${BASE_URL}/search`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `${BASE_URL}/${slug}`,
      },
    ],
  };

  const allArticles = getAllArticles();
  const latestArticles = [...allArticles]
    .filter((a) => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 8);
  const bacaJugaArticles = [...allArticles]
    .filter((a) => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
  const allTags = Array.from(new Set(allArticles.flatMap((a) => a.tags || [])));

  const categories = [
    {
      name: 'Smartphone',
      icon: Smartphone,
      count: allArticles.filter((a) =>
        a.tags?.some((t) => t.toLowerCase().includes('hp') || t.toLowerCase().includes('android'))
      ).length,
    },
    {
      name: 'Laptop',
      icon: Laptop,
      count: allArticles.filter((a) => a.tags?.some((t) => t.toLowerCase().includes('laptop'))).length,
    },
    {
      name: 'Windows',
      icon: Shield,
      count: allArticles.filter((a) => a.tags?.some((t) => t.toLowerCase().includes('windows'))).length,
    },
    {
      name: 'Security',
      icon: Cpu,
      count: allArticles.filter((a) =>
        a.tags?.some((t) => t.toLowerCase().includes('security') || t.toLowerCase().includes('malware'))
      ).length,
    },
    {
      name: 'Network',
      icon: Wifi,
      count: allArticles.filter((a) =>
        a.tags?.some((t) => t.toLowerCase().includes('wifi') || t.toLowerCase().includes('internet'))
      ).length,
    },
  ];

  const socialMediaLinks = [
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@rizelwinhaner',
      username: '@rizelwinhaner',
      description: 'Video diagnosa kilat, bedah motherboard & tips FYP',
      badge: 'Video FYP',
      icon: '/icons/tiktok.svg',
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@rizelwinhanerjr',
      username: '@rizelwinhanerjr',
      description: 'Tutorial mendalam & repair teardown',
      badge: 'Video Lab',
      icon: '/icons/youtube.svg',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/rizelwinhaner',
      username: '@rizelwinhaner',
      description: 'Dokumentasi teknis harian & case study',
      badge: 'Visual Feeds',
      icon: '/icons/instagram.svg',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/Mazrizzzzz',
      username: 'Mazrizzzzz',
      description: 'Forum diskusi teknisi & kabar komunitas',
      badge: 'Community',
      icon: '/icons/facebook.svg',
    },
  ];

  const tiktokMatches: MatchResult[] = matchProductsToArticle(
    article.title,
    article.content || '',
    slug,
    3
  );
  const goodMatches = tiktokMatches.filter((m) => m.score >= 5);
  const finalTiktokMatches =
    goodMatches.length > 0
      ? goodMatches
      : getFallbackProducts(2).map((p) => ({ product: p, score: 0, matchedKeywords: [] }));

  const waConsultUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    `Halo teknisi Riz.Net, saya sedang membaca panduan "${article.title}" dan ingin konsultasi servis device saya.`
  )}`;

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-blue-500/30 selection:text-blue-900 dark:selection:text-blue-100">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[130px]" />
        <div className="absolute top-[25%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 dark:bg-indigo-600/10 blur-[110px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 dark:bg-cyan-600/10 blur-[130px]" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            {
              '@context': 'https://schema.org',
              '@graph': [techArticle, howToSchema, authorSchemaData, faqPage, breadcrumbSchema, tagSchema].filter(Boolean),
            },
            null,
            2
          ),
        }}
      />

      <div className="container relative z-10 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
          <article
            id={`article-${slug}`}
            className="min-w-0 space-y-8"
            itemScope
            itemType="https://schema.org/TechArticle"
          >
            <Suspense
              fallback={
                <div className="h-24 bg-slate-200/50 dark:bg-slate-800/50 animate-pulse rounded-2xl w-full max-w-[728px] mx-auto" />
              }
            >
              <div className="w-full flex justify-center overflow-hidden">
                <AdUnit type="BANNER_728x90" className="w-full max-w-[728px]" />
              </div>
            </Suspense>

            <Card className="relative overflow-hidden p-6 sm:p-10 bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl border border-slate-200/70 dark:border-slate-800 rounded-3xl shadow-xl shadow-slate-200/30 dark:shadow-black/40">
              <header className="relative space-y-6">
                <div className="flex flex-wrap gap-2">
                  {(article.tags || []).slice(0, 3).map((tag, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 px-3 py-1 text-xs font-semibold tracking-wide uppercase rounded-lg"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <h1
                  className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-[1.18] tracking-tight"
                  itemProp="headline"
                >
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium pt-2">
                  <time dateTime={article.date} itemProp="datePublished" className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    {new Date(article.date).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-500" />
                    {article.readingTime || 5} menit baca
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <Link
                    href={`/author/${authorSlug}`}
                    className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 transition-colors font-semibold"
                  >
                    <User className="w-4 h-4" />
                    @{article.author || 'Rizelwinhaner'}
                  </Link>
                </div>

                <div className="p-5 bg-gradient-to-br from-blue-500/5 via-teal-500/5 to-transparent rounded-2xl border border-blue-500/20 text-slate-800 dark:text-slate-200">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
                    <Wrench className="w-4 h-4" />
                    <span>Solusi Ringkas Diagnosa Mandiri:</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {article.excerpt ||
                      '1) Hubungkan ke USB tester dan cek ada tidaknya konslet jalur VDD, 2) Lepas pasang fleksibel baterai dan tekan tombol kombinasi reset 15 detik, 3) Periksa jalur kapasitor dengan multitester mode buzzer.'}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Share2 className="w-4 h-4 text-[#00d4aa]" />
                    <span>Bagikan Pengetahuan Ini</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShareButtons slug={slug} title={article.title} />
                  </div>
                </div>
              </header>
            </Card>

            <div className="prose prose-slate dark:prose-invert prose-lg max-w-none">
              <AnimatedMarkdown html={contentHtml} />
            </div>

            <div className="my-8 p-3 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <AdUnit type="NATIVE_BANNER" className="w-full" />
            </div>

            {finalTiktokMatches.length > 0 && (
              <section className="mt-8">
                <TikTokProductRecommendation matches={finalTiktokMatches} articleTitle={article.title} />
              </section>
            )}

            <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 sm:p-8 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/70 shadow-sm">
              <div className="flex items-center gap-2.5 mb-6">
                <HelpCircle className="w-5 h-5 text-blue-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Pertanyaan Sering Diajukan (FAQ)
                </h3>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800"
                  >
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 flex items-start gap-2">
                      <span className="text-blue-500">Q:</span>
                      {faq.question}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <div className="rounded-2xl border border-blue-200/60 bg-blue-50/40 p-5 backdrop-blur-xl dark:border-blue-800/40 dark:bg-blue-950/30">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm leading-relaxed text-blue-900/90 dark:text-blue-100/90 font-medium">
                    Semua panduan telah diverifikasi secara teknis di laboratorium uji dan diperbarui secara berkala sesuai standar operasional industri.
                  </p>
                  <Link
                    href="/legal/editorial-policy"
                    className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 transition-colors"
                  >
                    Standar Kebijakan Editorial Kami <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </div>
              </div>
            </div>

            <section className="mt-12">
              <Link href={`/author/${authorSlug}`} className="block group">
                <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-6 md:p-8 shadow-xl shadow-slate-200/20 backdrop-blur-2xl transition-all duration-300 hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/30">
                  <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                    <div className="shrink-0">
                      <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-2xl ring-2 ring-slate-200 dark:ring-slate-700 shadow-md">
                        <SafeImage
                          src="/assets/foto-teknisi.webp"
                          alt={article.author || 'Author'}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {article.author || 'RizelWinhaner'}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="rounded-lg bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider"
                        >
                          Verified Specialist
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                        Lead Technician dengan pengalaman 10+ tahun dalam perbaikan motherboard laptop, mikrosolder smartphone, dan pemulihan data kritis.
                      </p>
                      <div className="pt-1 flex items-center justify-center sm:justify-start gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                        Lihat profil lengkap dan sertifikasi{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </section>

            {autoTags.length > 0 && (
              <section className="mt-12 rounded-3xl border border-slate-200/70 bg-white/70 p-6 md:p-8 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/60 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
                    <Tag className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Topik Terkait</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {autoTags.length} kata kunci dianalisis secara semantik
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {autoTags.map((tag, index) => {
                    const isTopTier = index < 5;
                    return (
                      <Link
                        key={`${tag}-${index}`}
                        href={`/search?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`}
                        className="group"
                      >
                        <Badge
                          variant="secondary"
                          className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                            isTopTier
                              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            {isTopTier && <TrendingUp className="h-3 w-3" />}#{tag}
                          </span>
                        </Badge>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <div className="mt-16 mb-10">
              <CommentSectionWrapper slug={slug} />
            </div>

            <section className="mt-16 mb-10">
              <div className="rounded-3xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl border border-slate-200/70 dark:border-slate-800 p-8 sm:p-12 shadow-xl shadow-slate-200/20 dark:shadow-black/30">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <Badge className="mb-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs px-3 py-1">
                    Official Network &amp; Media
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Terhubung di Saluran Resmi Kami
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-2 leading-relaxed">
                    Akses dokumentasi teardown perangkat, video tutorial mikrosolder, dan konsultasi interaktif melalui jaringan resmi Riz.Net.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {socialMediaLinks.map((social) => (
                    <SmartLink
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/30 dark:hover:border-blue-500/30 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
                        <Image
                          src={social.icon}
                          alt={social.name}
                          width={24}
                          height={24}
                          className="w-6 h-6 object-contain"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-bold text-slate-900 dark:text-white text-base">
                            {social.name}
                          </span>
                          <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/50 px-2 py-0.5 rounded-full">
                            {social.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {social.username}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-1">
                          {social.description}
                        </p>
                      </div>
                    </SmartLink>
                  ))}
                </div>

                <div className="pt-6 border-t border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <SmartLink
                    href={waConsultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-sm sm:text-base transition-all shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Konsultasi Diagnosa Device via WA</span>
                    <ArrowRight className="w-4 h-4" />
                  </SmartLink>
                  <Link
                    href="/booking"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-2xl font-bold text-sm transition-all shadow-md"
                  >
                    <span>Ambil Nomor Antrean Servis</span>
                  </Link>
                </div>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-slate-200/70 dark:border-slate-800 shadow-xl shadow-slate-200/20 dark:shadow-black/20 overflow-hidden">
              <div className="relative px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-red-500/10 to-orange-500/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white shadow-sm">
                      <Flame className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        Artikel Terkini
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Pembaruan teknisi</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-full text-[10px] font-bold tracking-wide uppercase border border-red-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live
                  </span>
                </div>
              </div>

              <div className="p-3 space-y-1 max-h-[460px] overflow-y-auto">
                {latestArticles.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}`}
                    className="group flex gap-3 p-2.5 rounded-xl hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-all duration-200"
                  >
                    <div className="shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative ring-1 ring-slate-200 dark:ring-slate-700">
                      <SafeImage
                        src={item.thumbnail || `/og/${item.slug}.webp`}
                        fallbackSrc="/og.webp"
                        alt={item.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <h4 className="font-semibold text-xs text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 leading-snug mb-1">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                        <time dateTime={item.date}>
                          {new Date(item.date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </time>
                        <span>•</span>
                        <span>{item.readingTime || 5} min</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="p-3 border-t border-slate-100 dark:border-slate-800">
                <SmartLink
                  href="/search"
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-xl font-bold text-xs transition-all"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Lihat Indeks Panduan Lengkap</span>
                </SmartLink>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-slate-200/70 dark:border-slate-800 p-6 shadow-xl shadow-slate-200/20 dark:shadow-black/20">
              <div className="flex items-center gap-2 mb-4">
                <FolderOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Klasifikasi Device</h3>
              </div>
              <div className="space-y-1.5">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.name}
                      href={`/search?q=${encodeURIComponent(cat.name.toLowerCase())}`}
                      className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100/70 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-medium text-xs text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {cat.name}
                        </span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-500 border-0"
                      >
                        {cat.count}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-slate-200/70 dark:border-slate-800 p-6 shadow-xl shadow-slate-200/20 dark:shadow-black/20">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Tag Populer</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allTags.slice(0, 12).map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`}
                    className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-20 pt-16 border-t border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Artikel Terkait Lainnya
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bacaJugaArticles.slice(0, 3).map((item) => (
              <RelatedArticleCard key={item.slug} {...item} compact={false} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <SmartLink
              href="/search"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-2xl font-bold text-sm transition-all shadow-md hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Jelajahi Seluruh Indeks Solusi</span>
              <ChevronRight className="w-4 h-4" />
            </SmartLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function TikTokProductRecommendation({
  matches,
  articleTitle,
}: {
  matches: MatchResult[];
  articleTitle: string;
}) {
  if (matches.length === 0) return null;
  return (
    <div className="my-8 p-6 bg-gradient-to-br from-pink-500/5 via-purple-500/5 to-blue-500/5 rounded-3xl border border-purple-200/60 dark:border-purple-900/50 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl text-white shadow-sm">
          <ShoppingBag className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Peralatan &amp; Komponen Rekomendasi
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Suku cadang dan perkakas terverifikasi untuk mendukung pengerjaan artikel ini
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-[11px] text-pink-600 dark:text-pink-400 font-semibold bg-pink-500/10 px-2.5 py-1 rounded-full">
          <TrendingUp className="h-3 w-3" /> Rekomendasi
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map(({ product, score, matchedKeywords }) => (
          <TikTokProductCard
            key={product.id}
            product={product}
            score={score}
            matchedKeywords={matchedKeywords}
          />
        ))}
      </div>
    </div>
  );
}

function TikTokProductCard({
  product,
  score,
  matchedKeywords,
}: {
  product: TikTokProduct;
  score: number;
  matchedKeywords: string[];
}) {
  return (
    <a
      href={product.affiliateLink}
      target="_blank"
      rel="noopener noreferrer nofollow sponsored"
      className="group relative bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-600 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
    >
      <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
        <SafeImage
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <div className="space-y-2">
        <h4 className="font-semibold text-slate-900 dark:text-white text-xs line-clamp-2 leading-snug">
          {product.name}
        </h4>
        <div className="text-sm font-bold text-pink-600 dark:text-pink-400">{product.price}</div>
        <div className="w-full mt-2 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 group-hover:bg-purple-600 transition-colors">
          <span>Lihat Produk</span>
          <ExternalLink className="h-3 w-3" />
        </div>
      </div>
    </a>
  );
}
