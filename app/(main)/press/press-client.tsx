'use client';

import { useState } from 'react';
type Category = 'all' | 'product' | 'company' | 'partnership';

interface PressItem {
  id: string;
  category: Category;
  date: string;
  title: string;
  excerpt: string;
  hasMediaKit?: boolean;
}

const pressReleases: PressItem[] = [
  {
    id: 'pr-2026-001',
    category: 'product',
    date: 'September 01, 2026',
    title: 'RizNet Launches Next-Gen Cloud Infrastructure Platform',
    excerpt: 'Introducing a revolutionary cloud architecture designed for enterprise scalability and zero-trust security compliance.',
    hasMediaKit: true,
  },
  {
    id: 'pr-2026-002',
    category: 'partnership',
    date: 'August 15, 2026',
    title: 'CV Rizelwinhaner Teknologi Partners with Global Tech Giants',
    excerpt: 'Strategic alliance formed to expand AI-driven solutions across Southeast Asian markets.',
  },
  {
    id: 'pr-2026-003',
    category: 'company',
    date: 'July 22, 2026',
    title: 'Q3 2026 Financial Results Exceed Market Expectations',
    excerpt: 'Record-breaking revenue growth driven by enterprise adoption and international expansion.',
    hasMediaKit: true,
  },
];

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Releases' },
  { value: 'product', label: 'Product' },
  { value: 'company', label: 'Company' },
  { value: 'partnership', label: 'Partnerships' },
];

export function PressClient() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredPress = activeCategory === 'all' 
    ? pressReleases 
    : pressReleases.filter(p => p.category === activeCategory);

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => setDownloadingId(null), 1500);
  };

  return (
    <div className="press-page">
      
      <section className="press-hero">
        <div className="glass-container">
          <span className="press-label">NEWSROOM</span>
          <h1 className="press-title">Press & Media Center</h1>
          <p className="press-subtitle">
            Official announcements, brand assets, and media resources for journalists, investors, and partners.
          </p>
          
          <div className="press-filters">
            {categories.map(cat => (
              <button
                key={cat.value}
                className={`filter-btn ${activeCategory === cat.value ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="press-content">
        <div className="press-grid">
          {filteredPress.map(item => (
            <article key={item.id} className="press-card glass-panel">
              <div className="press-card-meta">
                <span className="press-category">{item.category.toUpperCase()}</span>
                <time className="press-date">{item.date}</time>
              </div>
              
              <h3 className="press-card-title">{item.title}</h3>
              <p className="press-card-excerpt">{item.excerpt}</p>
              
              <div className="press-card-actions">
                <button className="btn-read-more">Read Full Release →</button>
                
                {item.hasMediaKit && (
                  <button 
                    className={`btn-download ${downloadingId === item.id ? 'downloading' : ''}`}
                    onClick={() => handleDownload(item.id)}
                  >
                    {downloadingId === item.id ? 'Downloading...' : '📥 Media Kit'}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <section className="brand-assets glass-panel mt-12">
          <h2 className="assets-title">Brand Assets & Guidelines</h2>
          <p className="assets-desc">High-resolution logos, brand colors, and official photography for editorial use.</p>
          
          <div className="assets-grid">
            <div className="asset-item">
              <div className="asset-icon"></div>
              <h4>Logo Pack</h4>
              <p>SVG, PNG, EPS formats</p>
              <button className="btn-asset">Download (45 MB)</button>
            </div>
            <div className="asset-item">
              <div className="asset-icon"></div>
              <h4>Brand Guidelines</h4>
              <p>Typography, colors, usage rules</p>
              <button className="btn-asset">Download PDF</button>
            </div>
            <div className="asset-item">
              <div className="asset-icon"></div>
              <h4>Photo Library</h4>
              <p>Executive headshots, office photos</p>
              <button className="btn-asset">View Gallery</button>
            </div>
          </div>
        </section>

        <section className="media-contact glass-panel mt-12">
          <h2 className="contact-title">Media Inquiries</h2>
          <p className="contact-desc">For interview requests, press passes, or additional information:</p>
          
          <div className="contact-cards">
            <div className="contact-card">
              <h4>General Press</h4>
              <a href="mailto:press@riznetofficial.com">press@riznetofficial.com</a>
              <p>+62 822-5766-0240</p>
            </div>
            <div className="contact-card">
              <h4>Investor Relations</h4>
              <a href="mailto:ir@riznetofficial.com">ir@riznetofficial.com</a>
              <p>Available Mon–Fri, 9AM–5PM WIB</p>
            </div>
          </div>
        </section>
      </section>

    </div>
  );
}