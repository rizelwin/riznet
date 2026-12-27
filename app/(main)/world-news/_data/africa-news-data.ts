import { NewsArticle } from './news-data';

export const africaNews: NewsArticle[] = [
  {
    id: 'nigeria-tech-hub-2026',
    title: 'Nigeria Becomes Africa\'s Largest Tech Hub with $10B Investment',
    excerpt: 'Lagos attracts major tech companies, becoming Silicon Valley of Africa. Yabacon Valley now hosts over 500 startups.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-blue-600 dark:text-blue-400">Lagos, Nigeria</strong> — Nigeria has officially emerged as <strong>Africa's leading technology hub</strong>, attracting over <strong>$10 billion in investments</strong> in 2026 alone.</p>
        
        <div class="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950/30 dark:to-green-950/30 p-6 rounded-2xl border-l-4 border-blue-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Key Highlights:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>500+ startups</strong> now based in Lagos Yabacon Valley</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>$10 billion</strong> total investment in 2026</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>50,000+ tech jobs</strong> created this year</span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Yabacon Valley Expansion</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">The Yabacon Valley area in Lagos has transformed into a bustling tech ecosystem, hosting major companies like Flutterwave, Paystack, Andela, and emerging AI startups.</p>

        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">"Nigeria's tech ecosystem has reached a tipping point. We're not just participating in the global tech economy—we're leading innovation in fintech, healthtech, and agritech," said Chioma Okafor, Director of Nigeria Tech Council.</p>

        <blockquote class="border-l-4 border-blue-500 pl-6 py-2 italic text-slate-700 dark:text-slate-300 my-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-r-xl">
          "Lagos is now the Silicon Valley of Africa. The talent, innovation, and investment flowing into our ecosystem is unprecedented."
          <footer class="text-sm mt-2 not-italic text-slate-500">— Chioma Okafor, Nigeria Tech Council</footer>
        </blockquote>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Premium Times, TechCrunch Africa, Disrupt Africa, Nigerian Tech Council</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'Nigeria',
    region: 'africa',
    source: 'Premium Times',
    author: 'Chioma Okafor',
    publishedAt: '2026-09-08T10:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1560474104-1c7d25e4f2e5?w=800&h=600&fit=crop',
    tags: ['Nigeria', 'Technology', 'Startups', 'Africa', 'Fintech', 'Lagos'],
    isBreaking: false,
    isFeatured: true,
    views: 234567,
  },
  {
    id: 'south-africa-solar-farm-2026',
    title: 'South Africa Launches Africa\'s Largest Solar Farm, Powers 2 Million Homes',
    excerpt: 'Massive 1,500 MW renewable energy project in Northern Cape marks turning point in continent\'s energy future.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-emerald-600 dark:text-emerald-400">Cape Town, South Africa</strong> — South Africa has inaugurated <strong>Africa's largest solar farm</strong>, a massive <strong>1,500 megawatt facility</strong> in the Northern Cape that will power over 2 million homes.</p>

        <div class="bg-gradient-to-r from-emerald-50 to-yellow-50 dark:from-emerald-950/30 dark:to-yellow-950/30 p-6 rounded-2xl border-l-4 border-emerald-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Project Specifications:</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Capacity: <strong>1,500 MW</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Homes powered: <strong>2 million</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Investment: <strong>$2.5 billion</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>CO2 reduction: <strong>3 million tons/year</strong></span>
            </div>
          </div>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Energy Revolution</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">The Northern Cape Solar Farm represents a major milestone in South Africa's transition away from coal-dependent energy. The project features over 4 million solar panels spread across 8,000 hectares.</p>

        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">"This is not just about electricity—it's about energy independence, job creation, and leading Africa's renewable energy revolution," said President Cyril Ramaphosa at the inauguration ceremony.</p>

        <div class="my-6 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <h4 class="font-bold mb-3 text-slate-900 dark:text-white">Environmental Impact:</h4>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li class="flex justify-between items-center p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded">
              <span> Annual CO2 Reduction</span>
              <span class="font-bold text-emerald-600">3M tons</span>
            </li>
            <li class="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded">
              <span>💡 Equivalent to Planting</span>
              <span class="font-bold">50 million trees</span>
            </li>
            <li class="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-800 rounded">
              <span> Jobs Created</span>
              <span class="font-bold">15,000+</span>
            </li>
          </ul>
        </div>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>News24, South African Department of Energy, Reuters Africa, Bloomberg Green</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'South Africa',
    region: 'africa',
    source: 'News24',
    author: 'Thabo Mbeki',
    publishedAt: '2026-09-07T07:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop',
    tags: ['South Africa', 'Solar Energy', 'Renewable', 'Climate', 'Green Energy'],
    isBreaking: false,
    isFeatured: true,
    views: 187654,
  },
  {
    id: 'egypt-pyramid-discovery-2026',
    title: 'Egypt Discovers Intact 4,000-Year-Old Pyramid Near Cairo',
    excerpt: 'Archaeological breakthrough reveals perfectly preserved ancient tomb with hieroglyphics and artifacts from Middle Kingdom period.',
    content: `
      <div class="space-y-6">
        <div class="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 p-6 rounded-2xl border-l-4 border-amber-500 my-6">
          <h4 class="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            Discovery Details:
          </h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Age:</strong> Approximately 4,000 years old</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Period:</strong> Middle Kingdom (12th Dynasty)</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Location:</strong> 20 km south of Cairo</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Condition:</strong> Remarkably intact with original seal</span>
            </li>
          </ul>
        </div>

        <p class="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          <strong class="text-amber-600 dark:text-amber-400">Cairo, Egypt</strong> — Egyptian archaeologists have made a <strong>historic discovery</strong>: a perfectly preserved 4,000-year-old pyramid near Cairo, complete with intact hieroglyphics, sarcophagus, and ancient artifacts.
        </p>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">Historic Find</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">The pyramid, believed to belong to a high-ranking official from the 12th Dynasty, was discovered during excavation work near the Saqqara necropolis. The tomb's entrance was sealed with the original limestone block bearing the owner's name.</p>

        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">"This is one of the most significant discoveries in Egyptian archaeology in the past decade," said Dr. Mahmoud Hassan, head of the excavation team. "The preservation is extraordinary—we found jewelry, pottery, and papyrus scrolls that provide new insights into Middle Kingdom burial practices."</p>

        <blockquote class="border-l-4 border-amber-500 pl-6 py-2 italic text-slate-700 dark:text-slate-300 my-6 bg-amber-50/50 dark:bg-amber-900/10 rounded-r-xl">
          "The hieroglyphics inside tell stories we've never seen before. This discovery will rewrite chapters of ancient Egyptian history."
          <footer class="text-sm mt-2 not-italic text-slate-500">— Dr. Mahmoud Hassan, Lead Archaeologist</footer>
        </blockquote>

        <div class="my-6 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <h4 class="font-bold mb-3 text-slate-900 dark:text-white">Artifacts Discovered:</h4>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li class="flex items-center gap-2 p-2 bg-amber-50 dark:bg-amber-950/30 rounded">
              <span className="text-amber-600">🏺</span>
              <span>Intact sarcophagus with painted decorations</span>
            </li>
            <li class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded">
              <span className="text-amber-600">📜</span>
              <span>Ancient papyrus scrolls with religious texts</span>
            </li>
            <li class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded">
              <span className="text-amber-600">💎</span>
              <span>Gold jewelry and precious stones</span>
            </li>
            <li class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded">
              <span className="text-amber-600">🏺</span>
              <span>Ceremonial pottery and canopic jars</span>
            </li>
          </ul>
        </div>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Al-Ahram, Egypt Today, National Geographic, Ministry of Tourism and Antiquities</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'Egypt',
    region: 'africa',
    source: 'Al-Ahram',
    author: 'Mahmoud Hassan',
    publishedAt: '2026-09-05T12:00:00Z',
    readTime: 8,
    thumbnail: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&h=600&fit=crop',
    tags: ['Egypt', 'Archaeology', 'Pyramid', 'History', 'Ancient Egypt', 'Discovery'],
    isBreaking: true,
    isFeatured: true,
    views: 654321,
  },
  {
    id: 'kenya-mobile-money-2026',
    title: 'Kenya\'s M-Pesa Reaches 50 Million Users, Processes $100B Annually',
    excerpt: 'Mobile money revolution continues as Kenya\'s fintech innovation spreads across East Africa.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-green-600 dark:text-green-400">Nairobi, Kenya</strong> — Kenya's revolutionary mobile money service <strong>M-Pesa</strong> has reached a historic milestone of <strong>50 million active users</strong> across Africa, processing over <strong>$100 billion in transactions annually</strong>.</p>

        <div class="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30 p-6 rounded-2xl border-l-4 border-green-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">M-Pesa by the Numbers:</h4>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div class="p-3 bg-white dark:bg-slate-800 rounded-lg">
              <div class="text-2xl font-bold text-green-600">50M</div>
              <div class="text-xs text-slate-600 dark:text-slate-400">Active Users</div>
            </div>
            <div class="p-3 bg-white dark:bg-slate-800 rounded-lg">
              <div class="text-2xl font-bold text-blue-600">$100B</div>
              <div class="text-xs text-slate-600 dark:text-slate-400">Annual Transactions</div>
            </div>
            <div class="p-3 bg-white dark:bg-slate-800 rounded-lg">
              <div class="text-2xl font-bold text-purple-600">12</div>
              <div class="text-xs text-slate-600 dark:text-slate-400">Countries</div>
            </div>
            <div class="p-3 bg-white dark:bg-slate-800 rounded-lg">
              <div class="text-2xl font-bold text-orange-600">96%</div>
              <div class="text-xs text-slate-600 dark:text-slate-400">Kenyan Households</div>
            </div>
          </div>
        </div>

        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Since its launch in 2007, M-Pesa has transformed financial inclusion in Africa, allowing users to send money, pay bills, and access banking services using basic mobile phones.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Daily Nation, The Standard, Safaricom, Central Bank of Kenya</p>
        </div>
      </div>
    `,
    category: 'economy',
    country: 'Kenya',
    region: 'africa',
    source: 'Daily Nation',
    author: 'James Mwangi',
    publishedAt: '2026-09-06T09:00:00Z',
    readTime: 5,
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    tags: ['Kenya', 'M-Pesa', 'Fintech', 'Mobile Money', 'Africa'],
    isBreaking: false,
    isFeatured: true,
    views: 298765,
  },
  {
    id: 'morocco-world-cup-2026',
    title: 'Morocco Unveils $2 Billion Stadiums for 2030 World Cup',
    excerpt: 'Six state-of-the-art venues to host FIFA World Cup 2030, co-hosted with Spain and Portugal.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-red-600 dark:text-red-400">Rabat, Morocco</strong> — Morocco has unveiled ambitious plans for <strong>six world-class stadiums</strong> worth <strong>$2 billion</strong> as it prepares to co-host the <strong>2030 FIFA World Cup</strong> alongside Spain and Portugal.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Morocco World News, FIFA, Hespress, Reuters</p>
        </div>
      </div>
    `,
    category: 'sports',
    country: 'Morocco',
    region: 'africa',
    source: 'Morocco World News',
    author: 'Fatima Zahra',
    publishedAt: '2026-09-04T14:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1556057572-20c0f6431cb7?w=800&h=600&fit=crop',
    tags: ['Morocco', 'World Cup', 'FIFA', 'Sports', 'Infrastructure'],
    isBreaking: false,
    isFeatured: true,
    views: 176543,
  },
];

export default africaNews;