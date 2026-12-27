// app/(main)/shop/product/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowLeft, CheckCircle2, ExternalLink, Globe, Zap, 
  LayoutDashboard, Clock, ShieldCheck, MessageCircle, ShoppingCart 
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { getProductBySlug, products } from '@/data/products';
import { getProductDetail } from '@/data/product-details';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Not Found' };

  return {
    title: `${product.name} | Riz.Net Official`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: `${BASE_URL}${product.image}`, width: 1200, height: 630 }],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const detail = getProductDetail(slug);

  if (!product || !detail) notFound();

  const checkoutUrl = `/checkout?plan=${product.id}`;
  const waUrl = `https://wa.me/6282257660240?text=Halo%20saya%20tertarik%20dengan%20paket%20${encodeURIComponent(product.name)}`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/shop" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Kembali ke Shop
          </Link>
          <div className="hidden md:flex items-center gap-4">
            <span className="text-lg font-bold text-white">{product.name}</span>
            <Badge variant="accent">{product.category}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Link href={waUrl} target="_blank">
              <Button variant="outline" size="sm" className="border-zinc-700 hidden sm:flex">
                <MessageCircle size={16} className="mr-2" /> Chat
              </Button>
            </Link>
            <Link href={checkoutUrl}>
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold">
                Pesan Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pb-24">
        
        <section className="relative py-12 md:py-20 border-b border-zinc-800">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-emerald-500/5 group">
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
                {product.popular && <Badge variant="popular"><span className="fill-black mr-1">⭐</span> Most Popular</Badge>}
                {(product as any).liveUrl && (
                  <Link href={(product as any).liveUrl} target="_blank" className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-medium backdrop-blur-md hover:bg-emerald-500/30 transition-colors">
                    <Zap size={12} /> Live Site
                  </Link>
                )}
                {(product as any).demoUrl && (
                  <Link href={(product as any).demoUrl} target="_blank" className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-xs font-medium backdrop-blur-md hover:bg-blue-500/30 transition-colors">
                    <Globe size={12} /> View Demo
                  </Link>
                )}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">{product.name}</h1>
                <p className="text-xl text-zinc-400 leading-relaxed">{product.description}</p>
              </div>

              <div className="flex items-baseline gap-3 pt-4 border-t border-zinc-800">
                <span className="text-5xl font-bold text-emerald-400">{product.priceIDR}</span>
                {product.period !== 'forever' && <span className="text-zinc-500 text-lg">{product.period}</span>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {product.features.slice(0, 4).map((feat, i) => (
                  <div key={i} className="flex items-start gap-3 text-zinc-300">
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href={checkoutUrl} className="flex-1">
                  <Button size="lg" className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-base py-6">
                    <ShoppingCart size={20} className="mr-2" /> Pesan Paket Ini
                  </Button>
                </Link>
                <Link href={waUrl} target="_blank" className="flex-1">
                  <Button variant="outline" size="lg" className="w-full border-zinc-700 hover:bg-zinc-800 text-base py-6">
                    <MessageCircle size={20} className="mr-2" /> Konsultasi Gratis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16 max-w-5xl space-y-20">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <LayoutDashboard className="text-emerald-400" /> Deskripsi Lengkap
            </h2>
            <div className="prose prose-invert prose-lg max-w-none text-zinc-300 whitespace-pre-line leading-loose">
              {detail.fullDescription}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <ShieldCheck className="text-emerald-400" /> Spesifikasi Teknis
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {detail.technicalSpecs.map((spec, i) => (
                <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4 hover:border-zinc-700 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                  </div>
                  <span className="text-zinc-300 font-medium">{spec}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Clock className="text-emerald-400" /> Alur Pemesanan
            </h2>
            <div className="relative border-l-2 border-zinc-800 ml-4 space-y-8 pb-4">
              {detail.purchaseProcess.map((step, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-zinc-950 border-2 border-emerald-500" />
                  <p className="text-zinc-300 text-lg">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck size={20} className="text-emerald-400" /> Kebijakan Privasi
              </h3>
              <ul className="space-y-3">
                {detail.privacyPolicy.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                    <CheckCircle2 size={16} className="text-emerald-500/50 shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MessageCircle size={20} className="text-emerald-400" /> Customer Support
              </h3>
              <p className="text-zinc-400 whitespace-pre-line text-sm leading-relaxed">{detail.customerSupport}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <MessageCircle className="text-emerald-400" /> Pertanyaan Umum
            </h2>
            <div className="space-y-4">
              {detail.faq.map((faq, i) => (
                <div key={i} className="border border-zinc-800 rounded-xl overflow-hidden">
                  <div className="bg-zinc-900/50 p-6">
                    <h4 className="font-bold text-white mb-2">{faq.question}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}