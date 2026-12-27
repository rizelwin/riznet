import { NewsArticle } from './news-data';

export const asiaNews: NewsArticle[] = [
  {
    id: 'china-ai-chip-breakthrough-2026',
    title: 'China Unveils Advanced 3nm AI Chip, Challenging NVIDIA Dominance',
    excerpt: 'Huawei announces breakthrough in semiconductor technology with new Ascend 920 chip for AI applications.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-red-600 dark:text-red-400">Beijing, China</strong> — Huawei Technologies has officially unveiled its most advanced AI processor to date, the <strong>Ascend 920</strong>, a groundbreaking 3nm chip designed specifically for large-scale artificial intelligence training and inference.</p>
        
        <div class="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 p-6 rounded-2xl border-l-4 border-red-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            Key Specifications of Ascend 920:
          </h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>3nm Architecture:</strong> Built on China's most advanced domestic lithography process.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Performance:</strong> Delivers 2.5x higher FP16 performance compared to previous generation.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Energy Efficiency:</strong> 40% lower power consumption per TOPS than competing global chips.</span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Breaking the Sanctions Barrier</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">The launch of the Ascend 920 represents a significant technological leap for China's semiconductor industry, demonstrating resilience against years of export restrictions. The chip is already being deployed in major Chinese data centers for training next-generation large language models.</p>

        <blockquote class="border-l-4 border-red-500 pl-6 py-2 italic text-slate-700 dark:text-slate-300 my-6 bg-red-50/50 dark:bg-red-900/10 rounded-r-xl">
          "The Ascend 920 proves that innovation cannot be contained. We are not just catching up; we are setting new benchmarks for AI hardware efficiency."
          <footer class="text-sm mt-2 not-italic text-slate-500">— Richard Yu, CEO of Huawei Consumer BG</footer>
        </blockquote>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>South China Morning Post, Reuters Technology, Huawei Official Press Release, Nikkei Asia</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'China',
    region: 'asia',
    source: 'South China Morning Post',
    author: 'Li Wei',
    publishedAt: '2026-09-09T04:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
    tags: ['China', 'Huawei', 'AI Chip', 'Technology', 'Semiconductor'],
    isBreaking: true,
    isFeatured: true,
    views: 456789,
  },
  {
    id: 'japan-earthquake-tsunami-2026',
    title: 'Magnitude 7.8 Earthquake Strikes Japan, Tsunami Warning Issued',
    excerpt: 'Strong earthquake hits eastern Honshu coast. Tsunami waves up to 5 meters expected along Pacific coastline.',
    content: `
      <div class="space-y-6">
        <div class="bg-red-600 text-white p-4 rounded-xl flex items-center gap-4 animate-pulse shadow-lg shadow-red-500/20">
          <div class="bg-white/20 p-2 rounded-full">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>
          <div>
            <div class="font-bold uppercase tracking-wider text-sm">Emergency Alert</div>
            <div class="text-lg font-semibold">Tsunami Warning Active - Evacuate Immediately</div>
          </div>
        </div>

        <p class="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          <strong class="text-blue-600 dark:text-blue-400">Tokyo, Japan</strong> — A powerful <strong>magnitude 7.8 earthquake</strong> struck off the eastern coast of Honshu at 06:30 JST today. The Japan Meteorological Agency (JMA) has issued a major tsunami warning for coastal areas of Miyagi, Fukushima, and Ibaraki prefectures, predicting waves up to <strong>5 meters high</strong>.
        </p>

        <div class="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-2xl border-2 border-blue-500 my-6">
          <h4 class="font-bold text-blue-900 dark:text-blue-200 mb-3 flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Seismic Data:
          </h4>
          <ul class="space-y-2 text-blue-800 dark:text-blue-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Magnitude: <strong>7.8 Mw</strong></span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Depth: <strong>35 km</strong></span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Epicenter: <strong>120 km east of Sendai</strong></span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Emergency Response Activated</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Prime Minister Fumio Kishida has activated the Emergency Disaster Management Headquarters. The Self-Defense Forces have been mobilized for search and rescue operations, and all nuclear facilities in the affected region have been automatically shut down as a precautionary measure.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>NHK World, Japan Meteorological Agency, Kyodo News, Associated Press</p>
        </div>
      </div>
    `,
    category: 'politics',
    country: 'Japan',
    region: 'asia',
    source: 'NHK World',
    author: 'Yuki Tanaka',
    publishedAt: '2026-09-09T06:30:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
    tags: ['Japan', 'Earthquake', 'Tsunami', 'Natural Disaster', 'Emergency'],
    isBreaking: true,
    isFeatured: true,
    views: 892345,
  },
  {
    id: 'india-space-station-launch-2026',
    title: 'India Successfully Launches First Module of Bharatiya Space Station',
    excerpt: 'ISRO achieves historic milestone as India joins elite club of space station operators with successful orbital deployment.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-orange-600 dark:text-orange-400">Bengaluru, India</strong> — The Indian Space Research Organisation (ISRO) has achieved a monumental success with the flawless launch and orbital insertion of the <strong>Bharatiya Antariksha Station-1 (BAS-1)</strong>, marking India's entry into the exclusive group of nations capable of operating independent space stations.</p>
        
        <div class="bg-gradient-to-r from-orange-50 to-blue-50 dark:from-orange-950/30 dark:to-blue-950/30 p-6 rounded-2xl border-l-4 border-orange-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Mission Highlights:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Launch Vehicle:</strong> LVM3-M4 / Gaganyaan-Class Heavy Lift</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Orbit:</strong> Low Earth Orbit (LEO) at 400km altitude</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Crew Capacity:</strong> Designed for 3 astronauts for 30-day missions</span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">A New Era for Indian Space Exploration</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">ISRO Chairman S. Somanath confirmed that all systems aboard BAS-1 are nominal following separation from the upper stage. The module will undergo two weeks of autonomous testing before hosting its first crewed mission under the Gaganyaan program later this year.</p>

        <blockquote class="border-l-4 border-orange-500 pl-6 py-2 italic text-slate-700 dark:text-slate-300 my-6 bg-orange-50/50 dark:bg-orange-900/10 rounded-r-xl">
          "Today, India takes its rightful place among the space-faring nations. BAS-1 is not just a technological achievement; it is a symbol of our commitment to peaceful exploration and scientific discovery for all humanity."
          <footer class="text-sm mt-2 not-italic text-slate-500">— S. Somanath, Chairman of ISRO</footer>
        </blockquote>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>The Hindu, ISRO Official Website, Times of India, Space.com</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'India',
    region: 'asia',
    source: 'The Hindu',
    author: 'Priya Sharma',
    publishedAt: '2026-09-05T09:30:00Z',
    readTime: 8,
    thumbnail: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop',
    tags: ['India', 'ISRO', 'Space Station', 'Science', 'Gaganyaan'],
    isBreaking: false,
    isFeatured: true,
    views: 234567,
  },
  {
    id: 'singapore-fintech-hub-2026',
    title: 'Singapore Becomes World\'s Largest Fintech Hub, Surpassing London',
    excerpt: 'City-state attracts $15 billion in fintech investments in 2026, cementing status as global financial innovation capital.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-emerald-600 dark:text-emerald-400">Singapore</strong> — Singapore has officially surpassed London to become the <strong>world's largest fintech hub</strong>, attracting a record <strong>$15 billion in venture capital and direct investment</strong> in the first three quarters of 2026 alone.</p>

        <div class="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 p-6 rounded-2xl border-l-4 border-emerald-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Key Growth Drivers:</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Regulatory Sandbox: <strong>Fastest approval times globally</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Talent Pool: <strong>35,000+ fintech professionals</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Digital Payments: <strong>98% adoption rate</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Blockchain Integration: <strong>Leading CBDC pilot programs</strong></span>
            </div>
          </div>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Strategic Advantage</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">The Monetary Authority of Singapore (MAS) attributes this growth to its proactive regulatory framework, world-class digital infrastructure, and strategic position as a gateway between Eastern and Western markets. Major global banks have established dedicated AI-driven trading and wealth management divisions in the city-state.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Straits Times, Bloomberg Asia, MAS Annual Report, Financial Times</p>
        </div>
      </div>
    `,
    category: 'economy',
    country: 'Singapore',
    region: 'asia',
    source: 'Straits Times',
    author: 'Rachel Tan',
    publishedAt: '2026-09-08T02:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=600&fit=crop',
    tags: ['Singapore', 'Fintech', 'Finance', 'Economy', 'Investment'],
    isBreaking: false,
    isFeatured: true,
    views: 178234,
  },
  {
    id: 'south-korea-ev-battery-2026',
    title: 'South Korea Unveils Revolutionary Solid-State Battery, 1000km Range',
    excerpt: 'Samsung SDI and LG Energy Solution announce breakthrough in EV battery technology with commercial production set for 2027.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-indigo-600 dark:text-indigo-400">Seoul, South Korea</strong> — In a joint announcement that sent shockwaves through the automotive industry, <strong>Samsung SDI</strong> and <strong>LG Energy Solution</strong> have unveiled a commercially viable <strong>solid-state battery</strong> capable of delivering over <strong>1,000 kilometers of range</strong> on a single charge.</p>

        <div class="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-6 rounded-2xl border-l-4 border-indigo-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Technical Breakthroughs:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Energy Density:</strong> 500 Wh/kg (2x current lithium-ion batteries)</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Charging Speed:</strong> 10% to 80% in just 9 minutes</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Safety:</strong> Non-flammable solid electrolyte eliminates fire risk</span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Mass Production Timeline</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Both companies have confirmed that mass production will begin in Q3 2027 at their respective Gigafactories in Ulsan and Ochang. Major automakers including Hyundai, Kia, BMW, and Ford have already signed preliminary supply agreements worth over $20 billion.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Korea Herald, Yonhap News, Samsung SDI Investor Relations, Automotive News Asia</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'South Korea',
    region: 'asia',
    source: 'Korea Herald',
    author: 'Kim Min-jun',
    publishedAt: '2026-09-07T05:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=600&fit=crop',
    tags: ['South Korea', 'EV Battery', 'Technology', 'Samsung', 'LG'],
    isBreaking: false,
    isFeatured: true,
    views: 345678,
  },
];

export default asiaNews;