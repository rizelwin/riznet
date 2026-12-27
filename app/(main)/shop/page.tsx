// app/(main)/shop/page.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowRight, CheckCircle2, X, ShoppingCart, MessageCircle, 
  Globe, Zap, Info, LayoutDashboard, Clock, ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { ProductSearch } from '@/components/shop/ProductSearch';
import { ProductGallery } from '@/components/shop/ProductGallery'; 
import { products, categories } from '@/data/products';
import { getProductDetail } from '@/data/product-details';
import { liveProjects } from '@/data/data-live-projects'; 

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'process' | 'demo' | 'faq'>('overview');

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }
    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.priceValue - b.priceValue); break;
      case 'price-high': result.sort((a, b) => b.priceValue - a.priceValue); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [search, category, sortBy]);

  const openDetailModal = (product: typeof products[0]) => {
    setSelectedProduct(product);
    setActiveTab('overview');
    document.body.style.overflow = 'hidden';
  };

  const closeDetailModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetailModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const productDetail = selectedProduct ? getProductDetail(selectedProduct.id) : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/20">
      
      <section className="relative pt-24 pb-16 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-zinc-950 to-zinc-950 -z-10" />
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
            Professional Digital Solutions
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Jelajahi paket layanan kustom dan website siap pakai. Solusi enterprise-grade untuk pertumbuhan bisnis Anda.
          </p>
        </div>
      </section>

      <section className="py-16 bg-zinc-950 border-b border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Zap className="text-emerald-400 w-6 h-6" />
                Projects Available
              </h2>
              <p className="text-zinc-400 mt-1">Website premium yang sudah jadi, siap deploy, dan teruji.</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {liveProjects.map((project) => (
              <div key={project.id} className="group relative bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide flex items-center gap-1.5 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    {project.status}
                  </span>
                </div>
                
                <div className="relative h-64 bg-zinc-950 overflow-hidden">
                  <Image
                    src={project.gallery && project.gallery.length > 0 ? project.gallery[0] : project.image} 
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.webp'; 
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                    {project.techStack.slice(0, 3).map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded text-[10px] text-zinc-300 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">{project.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-6 text-xs text-zinc-400">
                    <div className="flex items-center gap-2">
                      <LayoutDashboard size={14} className="text-emerald-500" />
                      <span>{project.specifications.pages}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-emerald-500" />
                      <span>{project.specifications.delivery}</span>
                    </div>
                  </div>
                  
                  <div className="pt-5 border-t border-zinc-800 flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-white">{project.price}</div>
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">{project.priceNote}</div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link href={`/shop/project/${project.slug}`} className="px-3 py-2.5 rounded-xl font-semibold text-xs bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 transition-colors flex items-center gap-1.5">
                        <Info size={14} /> Detail
                      </Link>
                      <Link href={project.url} target="_blank" className="px-3 py-2.5 rounded-xl font-semibold text-xs bg-blue-600/20 text-blue-400 border border-blue-600/30 hover:bg-blue-600/30 transition-colors flex items-center gap-1.5">
                        <Globe size={14} /> Live
                      </Link>
                      <Link href={`/checkout?plan=${project.productId}`} className="px-3 py-2.5 rounded-xl font-semibold text-xs bg-emerald-500 hover:bg-emerald-400 text-black transition-colors flex items-center gap-1.5 shadow-lg shadow-emerald-500/10">
                        <ShoppingCart size={14} /> Pesan
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 space-y-6">
            <ProductSearch value={search} onChange={setSearch} />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setCategory('all')} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === 'all' ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800'}`}>
                  Semua
                </button>
                {categories.map((cat) => (
                  <button key={cat.slug} onClick={() => setCategory(cat.slug)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat.slug ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800'}`}>
                    {cat.name}
                  </button>
                ))}
              </div>
              
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-500">
                <option value="popular">Popular</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
                <option value="name">Nama A-Z</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div key={product.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300 flex flex-col">
                <div className="relative h-48 bg-zinc-950 overflow-hidden">
                  <Image 
                    src={'gallery' in product ? (product as any).gallery[0] : product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${product.gradient} shadow-lg`}>
                      <product.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-mono text-emerald-400 mb-2 uppercase">{product.category}</div>
                  <h3 className="text-lg font-bold mb-2 text-white">{product.name}</h3>
                  <p className="text-sm text-zinc-400 mb-4 line-clamp-2 flex-1">{product.description}</p>
                  
                  <div className="mb-5">
                    <span className="text-xl font-bold text-white">{product.priceIDR}</span>
                    {product.period !== 'forever' && <span className="text-xs text-zinc-500 ml-1">{product.period}</span>}
                  </div>

                  <div className="space-y-2">
                    <button onClick={() => openDetailModal(product)} className="w-full py-2.5 rounded-xl font-semibold text-sm bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 transition-colors flex items-center justify-center gap-2">
                      <Info size={16} /> Lihat Detail
                    </button>
                    <Link href={product.ctaUrl.includes('subscribe') ? `/checkout?plan=${product.id}` : product.ctaUrl} className="w-full py-2.5 rounded-xl font-semibold text-sm bg-emerald-500 hover:bg-emerald-400 text-black transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart size={16} /> {product.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity" onClick={closeDetailModal} />
          <div className="relative w-full max-w-5xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <Badge variant="accent">{selectedProduct.category}</Badge>
                {selectedProduct.popular && <Badge variant="popular">Most Popular</Badge>}
              </div>
              <button onClick={closeDetailModal} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                <X size={20} className="text-zinc-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              {!productDetail ? (
                <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
                  <Info className="w-12 h-12 text-zinc-600 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Detail Lengkap Segera Hadir</h3>
                  <Link href={`https://wa.me/6282257660240?text=Halo%20saya%20ingin%20tanya%20detail%20tentang%20${encodeURIComponent(selectedProduct.name)}`} target="_blank" className="mt-4 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors flex items-center gap-2">
                    <MessageCircle size={18} /> Chat WhatsApp
                  </Link>
                </div>
              ) : (
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="p-6 border-b lg:border-b-0 lg:border-r border-zinc-800 bg-zinc-950/50">
                    <ProductGallery images={'gallery' in selectedProduct ? (selectedProduct as any).gallery : [selectedProduct.image]} productName={selectedProduct.name} />
                    <div className="mt-6 p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-bold text-white">{selectedProduct.priceIDR}</span>
                        {selectedProduct.period !== 'forever' && <span className="text-sm text-zinc-500">{selectedProduct.period}</span>}
                      </div>
                      <div className="flex gap-3">
                        <Link href={`/checkout?plan=${selectedProduct.id}`} className="flex-1">
                          <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                            <ShoppingCart size={18} /> Pesan Sekarang
                          </button>
                        </Link>
                        <Link href={`https://wa.me/6282257660240?text=Halo%20saya%20tertarik%20dengan%20${encodeURIComponent(selectedProduct.name)}`} target="_blank" className="flex-1">
                          <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 border border-zinc-700">
                            <MessageCircle size={18} /> Konsultasi
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2">{selectedProduct.name}</h2>
                    <p className="text-zinc-400 mb-6 leading-relaxed">{selectedProduct.description}</p>
                    <div className="flex gap-1 mb-6 border-b border-zinc-800 overflow-x-auto">
                      {[
                        { id: 'overview', label: 'Overview', icon: Info },
                        { id: 'specs', label: 'Spesifikasi', icon: LayoutDashboard },
                        { id: 'process', label: 'Cara Beli', icon: Clock },
                        { id: 'demo', label: 'Live Demo', icon: Globe }, 
                        { id: 'faq', label: 'FAQ', icon: MessageCircle },
                      ].map((tab) => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}>
                          <tab.icon size={16} /> {tab.label}
                        </button>
                      ))}
                    </div>
                    <div className="min-h-[300px]">
                      {activeTab === 'overview' && <p className="text-zinc-300 leading-relaxed whitespace-pre-line">{productDetail.fullDescription}</p>}
                      {activeTab === 'specs' && (
                        <div className="grid grid-cols-1 gap-3">
                          {productDetail.technicalSpecs.map((s: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
                              <LayoutDashboard size={18} className="text-emerald-500" />
                              <span className="text-sm text-zinc-300">{s}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {activeTab === 'process' && (
                        <div className="space-y-4">
                          {productDetail.purchaseProcess.map((step: string, i: number) => (
                            <div key={i} className="flex gap-4">
                              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-sm font-bold border border-emerald-500/20 shrink-0">{i+1}</div>
                              <p className="text-zinc-300 pt-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {activeTab === 'demo' && (
                        <div className="space-y-6">
                          {productDetail.liveInfo && (
                            <div className="p-5 bg-emerald-950/20 border border-emerald-900/30 rounded-xl">
                              <div className="flex items-center gap-2 mb-3"><Zap className="w-5 h-5 text-emerald-400" /><h3 className="font-bold text-white">Live Project</h3></div>
                              <p className="text-zinc-400 text-sm mb-4">{productDetail.liveInfo.description}</p>
                              <Link href={productDetail.liveInfo.url} target="_blank" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium">Kunjungi Website <ExternalLink size={16} /></Link>
                            </div>
                          )}
                        </div>
                      )}
                      {activeTab === 'faq' && (
                        <div className="space-y-3">
                          {productDetail.faq.map((q: { question: string; answer: string }, i: number) => (
                            <div key={i} className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                              <h4 className="font-semibold text-white mb-2 text-sm">{q.question}</h4>
                              <p className="text-zinc-400 text-sm">{q.answer}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}