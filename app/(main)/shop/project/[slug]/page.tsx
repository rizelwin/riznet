// app/(main)/shop/project/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, CheckCircle2, ExternalLink, Globe, Zap, 
  LayoutDashboard, ShoppingCart, MessageCircle, ShieldCheck, 
  Layers, Sparkles, HelpCircle 
} from 'lucide-react';
import { liveProjects, getLiveProjectBySlug } from '@/data/data-live-projects';
import { Badge } from '@/components/common/Badge';
import { ProductGallery } from '@/components/shop/ProductGallery';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

export function generateStaticParams() {
  return liveProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getLiveProjectBySlug(slug);
  
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.name} — RizNet Enterprise Shop`,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.fullDescription,
      images: [{ url: `${BASE_URL}${project.image}`, width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const project = getLiveProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-28">
      <section className="border-b border-zinc-800/80 bg-zinc-950/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
          >
            <ArrowLeft size={16} /> Kembali ke Katalog Shop
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-zinc-400 font-mono">{project.status}</span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          <div className="lg:col-span-7 space-y-8">
            <ProductGallery 
              images={project.gallery && project.gallery.length > 0 ? project.gallery : [project.image]} 
              productName={project.name} 
            />

            <div className="p-6 sm:p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                <Sparkles className="text-emerald-400" size={20} />
                Fitur Unggulan Sistem
              </h3>
              <div className="grid sm:grid-cols-2 gap-3.5">
                {project.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckCircle2 size={17} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {project.demoInfo && (
              <div className="p-6 sm:p-8 bg-gradient-to-br from-blue-950/20 to-zinc-900 border border-blue-900/30 rounded-2xl">
                <div className="flex items-center gap-2.5 mb-3">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <h3 className="font-bold text-lg text-white">Demo Highlights & Experience</h3>
                </div>
                <p className="text-zinc-400 text-sm mb-4 leading-relaxed">{project.demoInfo.description}</p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {project.demoInfo.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.faq && project.faq.length > 0 && (
              <div className="space-y-4 pt-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                  <HelpCircle className="text-zinc-400" size={20} />
                  Pertanyaan Sering Diajukan
                </h3>
                <div className="space-y-3">
                  {project.faq.map((item, i) => (
                    <div key={i} className="p-5 bg-zinc-900/40 border border-zinc-800 rounded-xl">
                      <h4 className="font-semibold text-zinc-200 text-sm mb-2">{item.question}</h4>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="accent">{project.category}</Badge>
                <span className="text-xs text-zinc-500 font-mono">ID: {project.productId}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
                {project.name}
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {project.price}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  {project.status}
                </span>
              </div>
              <p className="text-xs text-zinc-500 mb-6">{project.priceNote}</p>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <Link href={project.url} target="_blank" className="flex-1">
                    <button className="w-full py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 border border-zinc-700">
                      <Globe size={18} /> Live Demo
                    </button>
                  </Link>
                  <Link href={`/checkout?plan=${project.productId}`} className="flex-1">
                    <button className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2">
                      <ShoppingCart size={18} /> Pesan Sekarang
                    </button>
                  </Link>
                </div>
                <Link 
                  href={`https://wa.me/6282257660240?text=Halo%20saya%20tertarik%20dengan%20project%20${encodeURIComponent(project.name)}`}
                  target="_blank"
                  className="w-full py-3 bg-zinc-950 hover:bg-zinc-800/80 text-zinc-300 hover:text-white border border-zinc-800 rounded-xl transition-colors text-xs sm:text-sm font-medium flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} className="text-emerald-400" /> Konsultasi Custom via WhatsApp
                </Link>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800/80 flex items-center justify-around text-xs text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-emerald-400" /> Garansi 30 Hari
                </div>
                <div className="flex items-center gap-1.5">
                  <Layers size={16} className="text-emerald-400" /> Siap Deploy
                </div>
              </div>
            </div>

            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                Tech Stack Architecture
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-zinc-800/80 border border-zinc-700/60 text-zinc-200 rounded-lg text-xs font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <LayoutDashboard className="text-emerald-400" size={18} />
                Spesifikasi Teknis
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {Object.entries(project.specifications).map(([key, value]) => (
                  <div key={key} className="p-3 bg-zinc-950/60 border border-zinc-800/70 rounded-xl">
                    <span className="text-zinc-500 uppercase block mb-1 text-[10px] tracking-wider">{key}</span>
                    <span className="text-zinc-200 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                Direkomendasikan Untuk
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.targetAudience.map((audience, i) => (
                  <span key={i} className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs">
                    {audience}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-800 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <span className="text-xs text-zinc-400 block">Total Investasi</span>
          <span className="text-lg font-bold text-white">{project.price}</span>
        </div>
        <div className="flex gap-2">
          <Link href={project.url} target="_blank">
            <button className="px-3.5 py-2.5 bg-zinc-800 text-white text-xs font-semibold rounded-xl border border-zinc-700">
              Demo
            </button>
          </Link>
          <Link href={`/checkout?plan=${project.productId}`}>
            <button className="px-5 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-xl shadow-lg">
              Pesan
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
