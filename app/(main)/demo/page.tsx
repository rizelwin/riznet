// app/(main)/demo/page.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ExternalLink, 
  Github, 
  Globe, 
  Layout, 
  Zap, 
  Code2, 
  Palette, 
  Smartphone,
  ArrowRight,
  CheckCircle2,
  Play
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';

const demoProjects = [
  {
    id: 'defense-studio',
    name: 'Defense Studio',
    category: 'Creative Agency',
    url: 'https://defensestudio.vercel.app',
    description: 'Website portofolio studio kreatif dengan desain modern, dark aesthetic, dan animasi smooth. Dilengkapi dengan CMS untuk manajemen konten.',
    longDescription: 'Defense Studio adalah platform digital premium untuk agency kreatif. Website ini menampilkan portofolio dengan gallery interaktif, animasi entrance yang elegan, dan sistem manajemen konten yang powerful.',
    image: '/assets/def.png',
    gallery: [
      '/assets/def1.png',
      '/assets/def2.png',
      '/assets/def3.png'
    ],
    techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase'],
    features: [
      'Dark/Light mode toggle',
      'Portfolio gallery dengan filter',
      'Smooth scroll animations',
      'Contact form dengan validation',
      'SEO optimized',
      '100% Responsive'
    ],
    metrics: {
      performance: '98',
      accessibility: '100',
      seo: '100'
    },
    status: 'live'
  },
  {
    id: 'rizel-personal',
    name: 'Rizelwinhaner',
    category: 'Personal Branding',
    url: 'https://rizelwinhaner.vercel.app',
    description: 'Website personal branding profesional dengan CV builder interaktif dan portfolio showcase. Perfect untuk freelancer dan profesional.',
    longDescription: 'Platform personal branding yang dilengkapi dengan CV builder, portfolio projects, dan sistem contact yang terintegrasi. Desain clean dan modern untuk memaksimalkan personal branding.',
    image: '/assets/per.png',
    gallery: [
      '/assets/per1.png',
      '/assets/per2.png',
      '/assets/per3.png',
      '/assets/per4.png'
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    features: [
      'CV builder dengan PDF export',
      'Portfolio showcase',
      'Skills visualization',
      'Contact form',
      'Fast loading (<1s)',
      'Mobile-first design'
    ],
    metrics: {
      performance: '95',
      accessibility: '98',
      seo: '95'
    },
    status: 'live'
  },
  {
    id: 'ecommerce-demo',
    name: 'E-Commerce Platform',
    category: 'E-Commerce',
    url: '/demo/ecommerce',
    description: 'Platform e-commerce modern dengan fitur lengkap: katalog produk, keranjang belanja, checkout, dan dashboard admin.',
    longDescription: 'Solusi e-commerce komprehensif dengan sistem manajemen produk, inventory tracking, payment gateway integration, dan analytics dashboard.',
    image: '/assets/ecommerce-pro.webp',
    gallery: [
      '/assets/ecommerce-pro.webp',
      '/assets/ecommerce-pro-2.webp'
    ],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    features: [
      'Product catalog & search',
      'Shopping cart & checkout',
      'Payment gateway',
      'Order management',
      'Admin dashboard',
      'Inventory tracking'
    ],
    metrics: {
      performance: '92',
      accessibility: '95',
      seo: '98'
    },
    status: 'demo'
  }
];

export default function DemoPage() {
  const [selectedProject, setSelectedProject] = useState<typeof demoProjects[0] | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      
      <section className="relative pt-24 pb-16 overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-zinc-950 to-zinc-950" />
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
            Explore Our Work
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Jelajahi demo project yang telah kami bangun. Setiap project dirancang dengan standar enterprise dan performa tinggi.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoProjects.map((project) => (
              <div 
                key={project.id}
                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300"
              >
                <div className="relative aspect-video bg-zinc-950 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <Badge variant={project.status === 'live' ? 'success' : 'default'}>
                      {project.status === 'live' ? 'Live' : 'Demo'}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        setSelectedProject(project);
                        setActiveImage(0);
                      }}
                      className="p-2 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <Play size={16} className="text-white" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-xs font-mono text-emerald-400 mb-2 uppercase">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                  <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech, i) => (
                      <span 
                        key={i}
                        className="px-2 py-1 bg-zinc-800 text-zinc-300 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 bg-zinc-800 text-zinc-400 rounded text-xs">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-6 pt-4 border-t border-zinc-800">
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-400">{project.metrics.performance}</div>
                      <div className="text-[10px] text-zinc-500 uppercase">Performance</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-400">{project.metrics.accessibility}</div>
                      <div className="text-[10px] text-zinc-500 uppercase">A11y</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-400">{project.metrics.seo}</div>
                      <div className="text-[10px] text-zinc-500 uppercase">SEO</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={project.url}
                      target="_blank"
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full border-zinc-700 hover:bg-zinc-800">
                        <Globe size={16} className="mr-2" />
                        Visit
                      </Button>
                    </Link>
                    <button
                      onClick={() => {
                        setSelectedProject(project);
                        setActiveImage(0);
                      }}
                      className="flex-1"
                    >
                      <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black">
                        <Play size={16} className="mr-2" />
                        Demo
                      </Button>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-zinc-800 bg-zinc-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose Our Solutions</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Setiap project dibangun dengan standar industri terbaik dan teknologi modern
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: 'Lightning Fast',
                description: 'Optimized untuk performa maksimal dengan loading time <2 detik'
              },
              {
                icon: <Smartphone className="w-6 h-6 text-emerald-400" />,
                title: 'Fully Responsive',
                description: 'Tampilan sempurna di semua device: desktop, tablet, dan mobile'
              },
              {
                icon: <Code2 className="w-6 h-6 text-blue-400" />,
                title: 'Clean Code',
                description: 'Codebase yang terstruktur, maintainable, dan scalable'
              },
              {
                icon: <Palette className="w-6 h-6 text-purple-400" />,
                title: 'Modern Design',
                description: 'UI/UX yang modern, clean, dan user-friendly'
              }
            ].map((feature, i) => (
              <div 
                key={i}
                className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-emerald-500/30 transition-colors"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-blue-500/10 border border-emerald-500/20 rounded-2xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to Start Your Project?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Konsultasikan ide project Anda dengan tim expert kami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4">
                  View Packages
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="https://wa.me/6282257660240" target="_blank">
                <Button variant="outline" className="border-zinc-600 hover:border-emerald-500 px-8 py-4">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
            onClick={() => setSelectedProject(null)}
          />
          
          <div className="relative w-full max-w-5xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedProject.name}</h2>
                <p className="text-sm text-zinc-400">{selectedProject.category}</p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={selectedProject.url}
                  target="_blank"
                >
                  <Button variant="outline" size="sm" className="border-zinc-700">
                    <ExternalLink size={16} className="mr-2" />
                    Live Site
                  </Button>
                </Link>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <span className="sr-only">Close</span>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="grid lg:grid-cols-2 gap-0">
                
                <div className="p-6 border-b lg:border-b-0 lg:border-r border-zinc-800">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-950 mb-4">
                    <Image
                      src={selectedProject.gallery[activeImage]}
                      alt={`${selectedProject.name} - Preview ${activeImage + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  {selectedProject.gallery.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto">
                      {selectedProject.gallery.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImage(idx)}
                          className={`relative flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                            activeImage === idx 
                              ? 'border-emerald-500 ring-2 ring-emerald-500/20' 
                              : 'border-zinc-800 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <Image
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-6">
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">About This Project</h3>
                    <p className="text-zinc-400 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Technology Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-lg text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                          <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-zinc-800">
                    <h3 className="text-lg font-semibold text-white mb-3">Performance Metrics</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3 bg-zinc-950 rounded-lg text-center">
                        <div className="text-2xl font-bold text-emerald-400 mb-1">
                          {selectedProject.metrics.performance}%
                        </div>
                        <div className="text-xs text-zinc-500">Performance</div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-400 mb-1">
                          {selectedProject.metrics.accessibility}%
                        </div>
                        <div className="text-xs text-zinc-500">Accessibility</div>
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-lg text-center">
                        <div className="text-2xl font-bold text-purple-400 mb-1">
                          {selectedProject.metrics.seo}%
                        </div>
                        <div className="text-xs text-zinc-500">SEO</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 p-6 bg-zinc-900">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href={selectedProject.url} target="_blank" className="flex-1">
                  <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold">
                    <Globe size={18} className="mr-2" />
                    Visit Live Site
                  </Button>
                </Link>
                <Link href="/shop" className="flex-1">
                  <Button variant="outline" className="w-full border-zinc-700 hover:bg-zinc-800">
                    <Layout size={18} className="mr-2" />
                    View Similar Package
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}