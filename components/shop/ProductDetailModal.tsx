'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ExternalLink, ShoppingCart, MessageCircle, CheckCircle2, Globe, Zap } from 'lucide-react';
import type { LiveProject } from '@/data/data-live-projects';
import { ProductGallery } from './ProductGallery';
import { Badge } from '@/components/common/Badge';

interface ProductDetailModalProps {
  product: LiveProject;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'demo' | 'faq'>('overview');

  const checkoutUrl = `/checkout?plan=${product.productId}`;
  const waUrl = `https://wa.me/6282257660240?text=Halo%20saya%20tertarik%20dengan%20${encodeURIComponent(product.name)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-6xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <Badge variant="accent">{product.category}</Badge>
            {product.status === 'Available' && (
              <span className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Available
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X size={20} className="text-zinc-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid lg:grid-cols-2 gap-0">
            
            <div className="p-6 border-b lg:border-b-0 lg:border-r border-zinc-800">
              <ProductGallery images={product.gallery} productName={product.name} />
              
              <div className="mt-6 p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-white">{product.price}</span>
                  <span className="text-sm text-zinc-500">{product.priceNote}</span>
                </div>
                <div className="flex gap-3">
                  <Link href={checkoutUrl} className="flex-1">
                    <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart size={18} />
                      Pesan Sekarang
                    </button>
                  </Link>
                  <Link href={waUrl} target="_blank" className="flex-1">
                    <button className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 border border-zinc-700">
                      <MessageCircle size={18} />
                      Konsultasi
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-3">{product.name}</h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">{product.description}</p>

              <div className="flex gap-2 mb-6 border-b border-zinc-800">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'specs', label: 'Spesifikasi' },
                  { id: 'demo', label: 'Live Demo' },
                  { id: 'faq', label: 'FAQ' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-emerald-500 text-emerald-400'
                        : 'border-transparent text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="min-h-[400px]">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Deskripsi Lengkap</h3>
                      <p className="text-zinc-400 leading-relaxed whitespace-pre-line text-sm">
                        {product.fullDescription}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Fitur Utama</h3>
                      <ul className="grid grid-cols-2 gap-3">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                            <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Target Pengguna</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.targetAudience.map((audience, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm">
                            {audience}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white mb-4">Spesifikasi Teknis</h3>
                    <div className="space-y-3">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-3 border-b border-zinc-800 last:border-0">
                          <span className="text-zinc-400 capitalize text-sm">{key}</span>
                          <span className="text-white font-medium text-sm">{value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-white mb-3">Tech Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.techStack.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'demo' && (
                  <div className="space-y-6">
                    <div className="p-5 bg-emerald-950/20 border border-emerald-900/30 rounded-xl">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-lg font-semibold text-white">Live Project</h3>
                      </div>
                      <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                        {product.demoInfo.description}
                      </p>
                      <Link
                        href={product.url}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                      >
                        Kunjungi Website <ExternalLink size={16} />
                      </Link>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Highlights</h3>
                      <ul className="space-y-2">
                        {product.demoInfo.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                            <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'faq' && (
                  <div className="space-y-4">
                    {product.faq.map((item, idx) => (
                      <div key={idx} className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                        <h4 className="font-semibold text-white mb-2 text-sm">{item.question}</h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}