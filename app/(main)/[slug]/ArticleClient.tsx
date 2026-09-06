// app/(main)/[slug]/ArticleClient.tsx
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';
import AdUnit from '@/components/ads/AdUnit';
import AdsterraBanner from "@/components/ads/AdsterraAuto";
import AdsterraNative from "@/components/ads/AdsterraNative";
import { ViewCounter } from '@/components/view-counter';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';
import { 
  Calendar, Clock, User, Share2, MessageCircle, ArrowRight, 
  TrendingUp, BookOpen, Zap, AlertCircle, CheckCircle2, 
  ChevronRight, Tag as TagIcon 
} from 'lucide-react';

interface RelatedArticle {
  slug: string;
  title: string;
  thumbnail?: string;
  excerpt?: string;
  tags?: string[];
  readingTime?: number;
  date?: string;
}

interface ArticleClientProps {
  slug: string;
  title: string;
  tags: string[];
  autoTags?: string[];
  author: string;
  date: string;
  updated?: string;
  readingTime: number;
  content: string;
  waUrl: string;
  relatedArticles?: RelatedArticle[];
  thumbnail?: string;
}

function UtmTracker({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');
  const ref = searchParams.get('ref');

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[Article] Viewed:', { slug, utmSource, utmMedium, utmCampaign, ref });
    }
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: slug, utm_source: utmSource, utm_medium: utmMedium, utm_campaign: utmCampaign, ref,
      });
    }
  }, [slug, utmSource, utmMedium, utmCampaign, ref]);

  return null;
}

function ArticleError() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-20 h-20 mx-auto mb-6 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-red-500"/>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Gagal Memuat Artikel</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
        Maaf, terjadi kesalahan saat memuat konten artikel. Silakan coba lagi atau kembali ke beranda.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all">
          Kembali ke Beranda
        </Link>
        <button onClick={() => window.location.reload()} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-semibold transition-all">
          <Zap className="w-4 h-4"/> Coba Lagi
        </button>
      </div>
    </div>
  );
}

export default function ArticleClient({
  slug, title, tags, autoTags = [], author, date, updated, readingTime, content, waUrl, relatedArticles = [], thumbnail,
}: ArticleClientProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!content || typeof content !== 'string') return <ArticleError/>;

  const formattedDate = new Date(date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const formattedUpdated = updated ? new Date(updated).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) : null;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <>
      <Suspense fallback={null}><UtmTracker slug={slug}/></Suspense>
      <Suspense fallback={<div className="h-6 w-24 bg-muted rounded animate-pulse mb-8" />}>
        <ViewCounter slug={slug}/>
      </Suspense>

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight" itemProp="headline">{title}</h1>
        
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-6">
          <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400"/><time dateTime={date} itemProp="datePublished">{formattedDate}</time></div>
          {formattedUpdated && (<><span className="text-slate-300 dark:text-slate-700">•</span><div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400"/><span>Diperbarui <time dateTime={updated} itemProp="dateModified">{formattedUpdated}</time></span></div></>)}
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-purple-600 dark:text-purple-400"/><span>{readingTime} menit baca</span></div>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center gap-1.5"><User className="w-4 h-4 text-orange-600 dark:text-orange-400"/><span itemProp="author">{author}</span></div>
        </div>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {tags.map((tag, i) => (<Badge key={`orig-${i}`} variant="secondary" className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-700/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all cursor-pointer">#{tag}</Badge>))}
          </div>
        )}

        {mounted && (
          <div className="flex items-center justify-center gap-2 pt-6 border-t border-slate-200 dark:border-slate-800">
            <span className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5"><Share2 className="w-4 h-4"/>Bagikan:</span>
            <button onClick={() => navigator.share?.({ title, url: shareUrl })} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" aria-label="Share article"><Share2 className="w-4 h-4 text-slate-600 dark:text-slate-400"/></button>
          </div>
        )}
      </header>

      <AdsterraBanner position="top" className="w-full"/>

      <div className="my-8 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <AdUnit adSlot="3506280523" format="in-article"/>
      </div>

      <div className="article-content prose prose-lg max-w-none dark:prose-invert prose-headings:text-slate-900 dark:prose-headings:text-white prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-strong:text-slate-900 dark:prose-strong:text-white prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-pre:bg-slate-900 dark:prose-pre:bg-slate-800" itemProp="articleBody" dangerouslySetInnerHTML={{ __html: content }} />

      <AdsterraNative className="w-full" />

      <AdsterraBanner position="middle" className="w-full"/>

      <div className="my-8 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <AdUnit adSlot="7915710116" format="in-article"/>
      </div>

      {autoTags.length > 0 && (
        <section className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg"><TagIcon className="w-5 h-5 text-white"/></div>
            <div><h2 className="text-xl font-bold text-slate-900 dark:text-white">Topik & Tag Terkait</h2><p className="text-sm text-slate-600 dark:text-slate-400">{autoTags.length} tag terdeteksi otomatis dari konten</p></div>
          </div>
          <div className="flex flex-wrap gap-2">
            {autoTags.map((tag, index) => (
              <Link key={`auto-${index}`} href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`} className="group">
                <Badge variant="secondary" className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-300 ${index < 5 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg hover:-translate-y-0.5' : index < 10 ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'}`}>
                  <span className="flex items-center gap-1">{index < 5 && <TrendingUp className="w-3 h-3"/>}#{tag}</span>
                </Badge>
              </Link>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />Tag ini dihasilkan otomatis berdasarkan analisis konten untuk membantu Anda menemukan artikel terkait.</p>
          </div>
        </section>
      )}

      <AdsterraBanner position="bottom" className="w-full"/>

      <Card className="mt-12 p-6 sm:p-8 text-center bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-800 shadow-lg">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg"><MessageCircle className="w-8 h-8 text-white"/></div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Butuh Bantuan Teknis?</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto">Konsultasi gratis dengan teknisi bersertifikat ATEI. Respon cepat 24/7 via WhatsApp.</p>
        <Link href={waUrl} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg hover:scale-105"><span>Chat Sekarang</span><ArrowRight className="w-5 h-5"/></Link>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">+62 822-5766-0240 • Gratis & Tanpa Komitmen</p>
      </Card>

      <div className="mt-12"><Suspense fallback={<div className="h-48 animate-pulse bg-muted rounded-lg" />}><CommentSectionWrapper slug={slug}/></Suspense></div>

      {relatedArticles.length > 0 && (
        <section className="mt-12" itemProp="relatedLink">
          <div className="flex items-center gap-3 mb-6"><div className="w-1 h-8 bg-gradient-to-b from-indigo-500 to-blue-500 rounded-full"/><h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400"/>Baca Juga</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedArticles.slice(0, 4).map((item) => (
              <Link key={item.slug} href={`/${item.slug}`} className="group flex gap-3 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all">
                {item.thumbnail && (<div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800"><Image src={item.thumbnail} alt={item.title} width={64} height={64} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/></div>)}
                <div className="flex-1 min-w-0 flex flex-col justify-center"><h3 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors mb-1">{item.title}</h3><div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"><Clock className="w-3 h-3" /><span>{item.readingTime || 5} min</span></div></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {relatedArticles.length > 0 && <AdsterraBanner position="bottom" className="w-full" />}

      {relatedArticles.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-8"><div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"/><h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400"/>Artikel Terkait Lainnya</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArticles.slice(0, 3).map((item) => (
              <Link key={item.slug} href={`/${item.slug}`} className="group block">
                <Card className="p-5 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                  <div className="relative aspect-video mb-4 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    {item.thumbnail ? (<Image src={item.thumbnail} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110"/>) : (<div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center"><BookOpen className="w-12 h-12 text-slate-400 dark:text-slate-600"/></div>)}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-2 transition-colors mb-2">{item.title}</h3>
                  {item.excerpt && (<p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">{item.excerpt}</p>)}
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800"><Clock className="w-3 h-3"/><span>{item.readingTime || 5} menit baca</span>{item.date && (<><span className="text-slate-300 dark:text-slate-700">•</span><Calendar className="w-3 h-3"/><time dateTime={item.date}>{new Date(item.date).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'})}</time></>)}</div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center"><Link href="/artikel" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"><BookOpen className="w-5 h-5"/><span>Lihat Semua Artikel</span><ChevronRight className="w-5 h-5"/></Link></div>
        </section>
      )}
    </>
  );
}