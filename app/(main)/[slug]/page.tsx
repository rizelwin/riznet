// app/(main)/[slug]/page.tsx

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdUnit from '@/components/ads/AdUnit';
import { SafeImage } from '@/components/safe-image';
import { getArticleBySlug, getRelatedArticles, getAllArticles } from '@/lib/articles';
import { markdownToHtml } from '@/lib/markdown-to-html';
import { AnimatedMarkdown } from '@/components/AnimatedMarkdown';
import { generateFAQFromTitle } from '@/lib/utils/generateFAQFromTitle';
import { generateAuthorSchema } from '@/lib/seo/author-schema';
import { extractTagsFromContent, generateTagSchema } from '@/lib/utils/auto-tag-generator';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';
import RelatedArticleCard from '@/components/RelatedArticleCard';
import { articleActions } from '@/lib/actions/articles';
import { ShareButtons } from '@/components/ShareButtons';
import { ArticleStats } from '@/components/ArticleStats';
import { 
  MessageCircle, Clock, Calendar, TrendingUp, ArrowRight, Flame, BookOpen, Tag, 
  FolderOpen, Crown, Zap, User, Building2, Check, Smartphone, Laptop, Shield, Cpu,
  Wifi, ChevronRight, CheckCircle2, Sparkles, ShoppingBag, Star, ExternalLink
} from 'lucide-react';

import { matchProductsToArticle, getFallbackProducts } from '@/lib/tiktok-affiliate';
import type { MatchResult } from '@/lib/tiktok-affiliate';
import type { TikTokProduct } from '@/data/tiktok-products'; 

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

const ADSTERRA_SMARTLINK = 'https://www.profitableratecpmnetwork.com/sqqgsgdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

function monetizeLink(originalUrl: string): string {
  const monetizePatterns = [
    '/artikel',
    '/update-news',
    '/pricing',
    'wa.me',
  ];
  
  if (monetizePatterns.some(pattern => originalUrl.includes(pattern))) {
    return ADSTERRA_SMARTLINK;
  }
  
  return originalUrl;
}

export function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) notFound();

  const title = `${article.title} — Service HP & Laptop Profesional di Jakarta | Riz.Net`;
  const description = `${article.excerpt || 'Solusi teknis berdasarkan 1.200+ kasus nyata di Jakarta.'} Konsultasi gratis, garansi 2 bulan.`;
  
  const imageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || '/og/default.webp'}`;

  return {
    title,
    description,
    keywords: [
      ...(article.tags || []),
      'service hp jakarta',
      'service laptop jakarta',
      'teknisi elektronika jakarta',
      'perbaikan pc jakarta',
      'garansi 2 bulan',
      'konsultasi gratis',
    ],
    authors: [{ name: article.author || 'RizelWinhaner', url: `${BASE_URL}/about` }],
    alternates: { canonical: `${BASE_URL}/${slug}` },
    openGraph: {
      type: 'article',
      locale: 'id-ID',
      title,
      description,
      siteName: 'Riz.Net Official',
      url: `${BASE_URL}/${slug}`,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `Ilustrasi: ${article.title} — Riz.Net` }],
      publishedTime: article.date,
      modifiedTime: article.date,
      section: 'Artikel Teknis',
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
    contentHtml = typeof raw === 'string' ? raw : '<p>Konten tidak valid.</p>';
  } catch (error) {
    console.error('Error rendering markdown:', error);
    contentHtml = '<p>Maaf, konten artikel tidak dapat ditampilkan saat ini.</p>';
  }

  const ogImageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || '/og/default.webp'}`;

  const autoTags = extractTagsFromContent(article.title, article.content, article.tags || [], 20);
  const tagSchema = generateTagSchema(autoTags, `${BASE_URL}/${slug}`);

  let faqs = generateFAQFromTitle(article.title, 'Perbaikan Elektronika');
  if (faqs.length === 0) {
    faqs = [
      { question: `Apa isi artikel ini?`, answer: article.excerpt || 'Artikel ini memberikan solusi teknis berdasarkan pengalaman perbaikan nyata di Jakarta.' },
      { question: 'Apakah Riz.Net memberikan garansi?', answer: 'Ya. Kami memberikan garansi penuh 2 bulan untuk semua layanan perangkat keras dan perangkat lunak.' },
      { question: 'Apakah konsultasi gratis?', answer: 'Ya. Konsultasi dan diagnosa awal sepenuhnya gratis — tanpa komitmen apa pun.' },
    ];
  }

  const authorSlug = (article.author || 'RizelWinhaner').toLowerCase().replace(/\s+/g, '');
  const authorSchemaData = generateAuthorSchema({
    name: article.author || 'RizelWinhaner',
    url: `${BASE_URL}/author/${authorSlug}`,
    avatarUrl: `${BASE_URL}/assets/foto-teknisi.webp`,
    bio: 'Lead Technician with 10+ years of experience in laptop & smartphone repair. Specialized in data recovery and hardware troubleshooting.',
    expertise: ['Hardware Repair', 'Data Recovery', 'Windows Optimization', 'Network Troubleshooting'],
    certifications: ['ATEI Certified', 'CompTIA A+'],
    yearsExperience: 10,
    socialLinks: {
      instagram: 'https://www.instagram.com/rizelwinhaner',
      youtube: 'https://www.youtube.com/@rizelwinhanerjr',
      facebook: 'https://www.facebook.com/Mazrizzzzz',
    },
  });

  const techArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt || '',
    text: article.excerpt || '',
    datePublished: article.date,
    dateModified: article.date,
    author: { '@id': authorSchemaData['@id'] },
    publisher: {
      '@type': 'Organization',
      name: 'CV Rizelwinhaner Teknologi',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.webp`, width: 192, height: 192 },
    },
    image: ogImageUrl,
    articleSection: 'Artikel Teknis',
    keywords: (article.tags || []).join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/${slug}` },
    proficiencyLevel: 'Pemula',
    dependencies: 'Smartphone, laptop, atau PC',
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const relatedArticles = getRelatedArticles(slug, 2);
  const allArticles = getAllArticles();
  
  const latestArticles = [...allArticles]
    .filter(a => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 8);

  const bacaJugaArticles = [...allArticles]
    .filter(a => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const allTags = Array.from(new Set(allArticles.flatMap(a => a.tags || [])));
  const categories = [
    { name: 'Smartphone', icon: Smartphone, count: allArticles.filter(a => a.tags?.some(t => t.toLowerCase().includes('hp') || t.toLowerCase().includes('android'))).length },
    { name: 'Laptop', icon: Laptop, count: allArticles.filter(a => a.tags?.some(t => t.toLowerCase().includes('laptop'))).length },
    { name: 'Windows', icon: Shield, count: allArticles.filter(a => a.tags?.some(t => t.toLowerCase().includes('windows'))).length },
    { name: 'Security', icon: Cpu, count: allArticles.filter(a => a.tags?.some(t => t.toLowerCase().includes('security') || t.toLowerCase().includes('malware'))).length },
    { name: 'Network', icon: Wifi, count: allArticles.filter(a => a.tags?.some(t => t.toLowerCase().includes('wifi') || t.toLowerCase().includes('internet'))).length },
  ];

  const socialMediaLinks = [
    { name: 'Instagram', href: 'https://www.instagram.com/rizelwinhaner', username: '@rizelwinhaner', icon: '/icons/instagram.svg' },
    { name: 'YouTube', href: 'https://www.youtube.com/@rizelwinhanerjr', username: '@rizelwinhanerjr', icon: '/icons/youtube.svg' },
    { name: 'Facebook', href: 'https://www.facebook.com/Mazrizzzzz', username: 'Mazrizzzzz', icon: '/icons/facebook.svg' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@rizelwinhaner', username: '@rizelwinhaner', icon: '/icons/tiktok.svg' },
  ];

  const tiktokMatches: MatchResult[] = matchProductsToArticle(
    article.title,
    article.content || '',
    slug,
    3
  );

  const goodMatches = tiktokMatches.filter(m => m.score >= 5);
  const finalTiktokMatches = goodMatches.length > 0 
    ? goodMatches 
    : getFallbackProducts(2).map(p => ({
        product: p,
        score: 0,
        matchedKeywords: [],
      }));

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-blue-500/30 selection:text-blue-900 dark:selection:text-blue-100">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/15 dark:bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/15 dark:bg-indigo-600/10 blur-[100px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-500/15 dark:bg-cyan-600/10 blur-[120px]" />
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [techArticle, authorSchemaData, faqPage, tagSchema].filter(Boolean) }, null, 2),
        }}
      />

      <div className="container relative z-10 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-12 items-start">
          
          <article id={`article-${slug}`} className="min-w-0 space-y-8" itemScope itemType="https://schema.org/TechArticle">
            
            <Suspense fallback={<div className="h-24 bg-slate-200/50 dark:bg-slate-800/50 animate-pulse rounded-2xl backdrop-blur-sm" />}>
              <AdUnit adSlot="2171018719" format="display" />
            </Suspense>

            <Card className="relative overflow-hidden p-8 md:p-10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 shadow-2xl shadow-blue-900/5 dark:shadow-black/40">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-slate-800/40 pointer-events-none" />
              
              <header className="relative text-center space-y-6">
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {(article.tags || []).slice(0, 3).map((tag, i) => (
                    <Badge key={i} variant="secondary" className="bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 dark:border-blue-400/20 backdrop-blur-md px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-700 dark:from-white dark:to-slate-300" itemProp="headline">
                  {article.title}
                </h1>
                
                <ArticleStats slug={slug} />
                
                <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
                  <time dateTime={article.date} itemProp="datePublished" className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    {new Date(article.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-500" />
                    {article.readingTime || 5} menit baca
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <Link href={`/author/${authorSlug}`} className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 transition-all">
                    <User className="w-4 h-4" />
                    @{article.author || 'Rizelwinhaner'}
                  </Link>
                </div>

                <div className="pt-4 border-t border-slate-200/60 dark:border-slate-700/60 flex justify-center">
                  <ShareButtons slug={slug} title={article.title} />
                </div>
              </header>
            </Card>

            <div className="prose prose-slate dark:prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-img:shadow-xl prose-img:border prose-img:border-slate-200 dark:prose-img:border-slate-700">
              <AnimatedMarkdown html={contentHtml} />
            </div>

            {finalTiktokMatches.length > 0 && (
              <section className="mt-8">
                <TikTokProductRecommendation
                  matches={finalTiktokMatches}
                  articleTitle={article.title}
                />
              </section>
            )}

            <div className="space-y-4">
              <div className="group relative overflow-hidden rounded-2xl border border-blue-200/60 bg-blue-50/40 p-5 shadow-sm backdrop-blur-xl transition-all hover:shadow-md hover:border-blue-300/60 dark:border-blue-800/40 dark:bg-blue-950/30 dark:hover:border-blue-700/50">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100/80 text-blue-600 ring-1 ring-blue-200 backdrop-blur-sm dark:bg-blue-900/50 dark:text-blue-300 dark:ring-blue-800">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm leading-relaxed text-blue-900/80 dark:text-blue-100/90">
                    <span className="font-semibold"></span>. Semua konten diverifikasi secara teknis dan diperbarui berkala.
                    </p>
                    <Link href="/legal/editorial-policy" className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
                      Pelajari standar editorial kami
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <section className="mt-12">
              <Link href={`/author/${authorSlug}`} className="block group">
                <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white/60 p-6 md:p-8 shadow-xl shadow-slate-200/30 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:border-blue-500/30 dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/30 dark:hover:border-blue-400/40">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-opacity group-hover:bg-blue-500/20" />
                  
                  <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                    <div className="shrink-0">
                      <div className="relative h-24 w-24 overflow-hidden rounded-full ring-4 ring-white/60 shadow-inner dark:ring-slate-800/60">
                        <SafeImage src="/assets/foto-teknisi.webp" alt={article.author || 'Author'} width={96} height={96} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {article.author || 'RizelWinhaner'}
                        </h3>
                        <Badge variant="secondary" className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold text-blue-600 ring-1 ring-blue-500/20 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20 uppercase tracking-wider">
                          Expert Verified
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto sm:mx-0">
                        Lead Technician with 10+ years of experience in laptop & smartphone repair. Specialized in data recovery and hardware troubleshooting.
                      </p>
                      <div className="pt-2 flex items-center justify-center sm:justify-start gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 opacity-80 transition-opacity group-hover:opacity-100">
                        Lihat profil lengkap <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </section>

            {autoTags.length > 0 && (
              <section className="mt-12 rounded-3xl border border-slate-200/50 bg-white/40 p-6 md:p-8 backdrop-blur-2xl dark:border-slate-800/50 dark:bg-slate-900/40 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/20">
                    <Tag className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Topik & Tag Terkait</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{autoTags.length} tags terdeteksi dari konten</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2.5">
                  {autoTags.map((tag, index) => {
                    const isTopTier = index < 5;
                    const isMidTier = index < 10;
                    let tagClass = "border border-slate-200 bg-white/60 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-700/60";
                    
                    if (isTopTier) {
                      tagClass = "border border-blue-500/30 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:-translate-y-0.5";
                    } else if (isMidTier) {
                      tagClass = "border border-blue-200/50 bg-blue-50/60 text-blue-700 hover:bg-blue-100/80 dark:border-blue-800/50 dark:bg-blue-900/30 dark:text-blue-300 dark:hover:bg-blue-900/50";
                    }

                    return (
                      <Link key={`${tag}-${index}`} href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`} className="group">
                        <Badge variant="secondary" className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 ${tagClass}`}>
                          <span className="flex items-center gap-1.5">
                            {isTopTier && <TrendingUp className="h-3.5 w-3.5" />}
                            #{tag}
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
              <div className="rounded-3xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 p-8 md:p-12 shadow-2xl shadow-slate-200/30 dark:shadow-black/30">
                <div className="text-center mb-10">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                    Follow Media Sosial Kami
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-md mx-auto">
                    Dapatkan update terbaru, tips teknologi, dan promo eksklusif langsung di feed Anda.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  {socialMediaLinks.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 hover:border-blue-500/30 dark:hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-all duration-300">
                        <Image src={social.icon} alt={social.name} width={28} height={28} className="w-7 h-7 opacity-80 group-hover:opacity-100 transition-opacity" unoptimized />
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-slate-900 dark:text-white text-base">{social.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{social.username}</div>
                      </div>
                    </Link>
                  ))}
                </div>

             <div className="flex justify-center mt-6">
               <Link
                 href={monetizeLink("https://wa.me/6282257660240")}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-1 overflow-hidden"
                >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  <svg 
                   className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-110" 
                   viewBox="0 0 24 24" 
                   xmlns="http://www.w3.org/2000/svg"
                 >
                   <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span className="relative z-10">Chat on WhatsApp</span>
                  <ArrowRight className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                 </Link>
               </div>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24">
            
            <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/50 dark:border-slate-700/50 shadow-xl shadow-slate-200/20 dark:shadow-black/20 overflow-hidden">
              <div className="relative px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-red-50/80 to-orange-50/80 dark:from-red-900/20 dark:to-orange-900/20">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-500/20">
                      <Flame className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">Latest News</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Update terbaru hari ini</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-red-100 dark:bg-red-900/30 rounded-full border border-red-200 dark:border-red-800/50">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">Live</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-1 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {latestArticles.map((item, index) => {
                  const rank = index + 1;
                  const isTop3 = rank <= 3;
                  
                  return (
                    <Link
                      key={item.slug}
                      href={`/${item.slug}`}
                      className="group flex gap-4 p-3 rounded-2xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-300 border border-transparent hover:border-slate-200/60 dark:hover:border-slate-700/60"
                    >
                      {isTop3 && (
                        <div className="flex-shrink-0 mt-1">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-xs shadow-md ${
                            rank === 1 ? 'bg-gradient-to-br from-amber-400 to-orange-500' :
                            rank === 2 ? 'bg-gradient-to-br from-slate-300 to-slate-400' :
                            'bg-gradient-to-br from-orange-400 to-amber-600'
                          }`}>
                            {rank}
                          </div>
                        </div>
                      )}

                      <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative ring-1 ring-slate-200/50 dark:ring-slate-700/50">
                        <SafeImage
                          src={item.thumbnail || `/og/${item.slug}.webp`}
                          fallbackSrc="/og.webp"
                          alt={item.title}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-2">
                          {item.title}
                        </h4>
                        
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <time dateTime={item.date}>
                              {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                            </time>
                          </span>
                          <span className="text-slate-300 dark:text-slate-700">•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.readingTime || 5}m
                          </span>
                        </div>
                      </div>

                      <div className="flex-shrink-0 flex items-center self-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                        <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href={monetizeLink("/update-news")}
                  className="group flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View All News</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/50 dark:border-slate-700/50 p-6 shadow-xl shadow-slate-200/20 dark:shadow-black/20">
              <div className="flex items-center gap-2 mb-5">
                <FolderOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-slate-900 dark:text-white tracking-tight">Kategori</h3>
              </div>
              <div className="space-y-2">
                {categories.map((cat, index) => {
                  const Icon = cat.icon;
                  const colors = [
                    'from-blue-500 to-cyan-500',
                    'from-indigo-500 to-blue-500',
                    'from-slate-500 to-slate-600',
                    'from-emerald-500 to-teal-500',
                    'from-violet-500 to-purple-500',
                  ];
                  return (
                    <Link
                      key={cat.name}
                      href={`/artikel?category=${cat.name.toLowerCase()}`}
                      className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all duration-300 border border-transparent hover:border-slate-200/60 dark:hover:border-slate-700/60"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${colors[index]} flex items-center justify-center shadow-md shadow-slate-200/50 dark:shadow-black/20`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-semibold text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {cat.name}
                        </span>
                      </div>
                      <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold border-0">
                        {cat.count}
                      </Badge>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-2xl shadow-blue-900/20 border border-blue-800/30">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-[80px]" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg tracking-tight">Fitur Langganan</h3>
                    <p className="text-xs text-blue-200/80 font-medium">Upgrade untuk akses premium</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-300" />
                      <span className="font-semibold text-sm">Free</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">Rp 0</div>
                      <div className="text-[10px] text-slate-400">Selamanya</div>
                    </div>
                  </div>

                  <div className="relative p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md rounded-xl border border-cyan-400/40 shadow-lg shadow-cyan-500/10">
                    <div className="absolute -top-2.5 right-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] font-bold rounded-full shadow-lg uppercase tracking-wider">
                        <Zap className="w-3 h-3 fill-white"/> POPULER
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                        <span className="font-bold text-sm text-cyan-100">Pro</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-white">Rp 299K</div>
                        <div className="text-[10px] text-cyan-200/70">/bulan</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-purple-300" />
                      <span className="font-semibold text-sm">Enterprise</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">Rp 999K</div>
                      <div className="text-[10px] text-slate-400">/bulan</div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6 text-xs font-medium">
                  <li className="flex items-center gap-2.5 text-blue-100">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Tanpa iklan (Ad-free experience)</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-blue-100">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Akses konten premium & eksklusif</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-blue-100">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Priority support 24/7 via WhatsApp</span>
                  </li>
                </ul>

                <Link
                  href={monetizeLink("/pricing")}
                  className="group flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade Sekarang</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <p className="text-[10px] text-center text-blue-200/60 mt-4 font-medium">
                  30 hari uji coba gratis untuk Pro & Enterprise
                </p>
              </div>
            </div>

            <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/50 dark:border-slate-700/50 p-6 shadow-xl shadow-slate-200/20 dark:shadow-black/20">
              <div className="flex items-center gap-2 mb-5">
                <Tag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-slate-900 dark:text-white tracking-tight">Popular Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(0, 15).map((tag) => (
                  <Link
                    key={tag}
                    href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`}
                    className="px-3.5 py-2 text-xs font-semibold bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 hover:border-blue-200 dark:hover:border-blue-800 border border-transparent transition-all duration-300"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/50 dark:border-slate-700/50 p-4 shadow-xl shadow-slate-200/20 dark:shadow-black/20">
              <Suspense fallback={<div className="h-64 bg-slate-200/50 dark:bg-slate-800/50 animate-pulse rounded-2xl" />}>
                <AdUnit adSlot="2270417956" format="multiplex" />
              </Suspense>
            </div>
          </aside>
        </div>

        <section className="mt-20 pt-16 border-t border-slate-200/60 dark:border-slate-800/60">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-10 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full shadow-lg shadow-blue-500/30" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
              <TrendingUp className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              Artikel Terkait Lainnya
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bacaJugaArticles.slice(0, 3).map((item) => (
              <Link key={item.slug} href={`/${item.slug}`} className="group block">
                <Card className="p-0 h-full hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-black/40 hover:-translate-y-1.5 transition-all duration-500 border border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl overflow-hidden rounded-3xl">
                  <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <SafeImage
                      src={item.thumbnail || `/og/${item.slug}.webp`}
                      fallbackSrc="/og.webp"
                      alt={item.title}
                      width={400}
                      height={225}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {item.readingTime || 5} menit
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <time dateTime={item.date}>
                          {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        </time>
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href={monetizeLink("/artikel")}
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 rounded-2xl font-bold transition-all duration-300 shadow-xl shadow-slate-900/10 dark:shadow-white/10 hover:-translate-y-0.5"
            >
              <BookOpen className="w-5 h-5" />
              <span>Lihat Semua Artikel</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function TikTokProductRecommendation({ 
  matches, 
  articleTitle 
}: { 
  matches: MatchResult[]; 
  articleTitle: string;
}) {
  if (matches.length === 0) return null;

  return (
    <div className="my-8 p-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-200 shadow-lg dark:from-pink-950/30 dark:via-purple-950/30 dark:to-blue-950/30 dark:border-purple-800/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
          <ShoppingBag className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Produk Rekomendasi TikTok Shop
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Solusi terbaik untuk masalah yang dibahas di artikel ini
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-xs text-pink-600 dark:text-pink-400 font-semibold">
          <TrendingUp className="h-3 w-3" />
          Sponsored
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

      <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800/50">
        <p className="relative flex items-start gap-3">
                  <span>
                    Artikel ini mungkin berisi tautan afiliasi. Baca{' '}
                    <Link href="/legal/affiliate-disclosure" className="font-semibold text-amber-700 dark:text-amber-300 underline decoration-amber-500/30 hover:decoration-amber-500 transition-all">
                      kebijakan pengungkapan kami
                    </Link>.
                  </span>
                </p>
      </div>
    </div>
  );
}

function TikTokProductCard({ 
  product, 
  score, 
  matchedKeywords 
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
      className="group relative bg-white dark:bg-slate-800 rounded-xl p-4 border-2 border-purple-100 dark:border-purple-900/50 hover:border-purple-300 dark:hover:border-purple-700 transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1"
    >
      {score >= 10 && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs px-2 py-1 rounded-full font-bold shadow-md z-10">
          Best Match
        </div>
      )}

      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
        <SafeImage 
          src={product.image} 
          alt={product.name}
          width={200}
          height={200}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-slate-900 dark:text-white text-sm line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
          {product.name}
        </h4>

        {product.rating && (
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-slate-600 dark:text-slate-400">{product.rating}</span>
            {product.sold && (
              <span className="text-xs text-slate-400 dark:text-slate-500">• {product.sold} terjual</span>
            )}
          </div>
        )}

        <div className="text-lg font-bold text-pink-600 dark:text-pink-400">
          {product.price}
        </div>

        {matchedKeywords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {matchedKeywords.slice(0, 2).map(keyword => (
              <span 
                key={keyword}
                className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}

        <div className="w-full mt-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 group-hover:from-pink-600 group-hover:to-purple-700 transition-all">
          <span>Beli di TikTok</span>
          <ExternalLink className="h-3 w-3" />
        </div>
      </div>
    </a>
  );
}