import { NewsArticle } from './news-data';

export const middleEastNews: NewsArticle[] = [
  {
    id: 'uae-mars-colony-2026',
    title: 'UAE Announces First Permanent Mars Colony by 2035',
    excerpt: 'Ambitious "Mars 2117" project accelerates as UAE unveils plans for a self-sustaining human settlement on the Red Planet.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-amber-600 dark:text-amber-400">Dubai, UAE</strong> — The United Arab Emirates has unveiled the next phase of its "Mars 2117" project, announcing a concrete roadmap to establish the <strong>world's first permanent human settlement on Mars by 2035</strong>.</p>
        
        <div class="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 p-6 rounded-2xl border-l-4 border-amber-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Project Milestones:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>2028:</strong> Launch of autonomous cargo missions to build initial infrastructure.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>2031:</strong> First crewed mission (4 astronauts) for a 500-day surface stay.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>2035:</strong> Establishment of "Al Amal" (Hope) City, housing 100+ researchers.</span>
            </li>
          </ul>
        </div>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Gulf News, UAE Space Agency, Reuters, Al Jazeera</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'UAE',
    region: 'middle-east',
    source: 'Gulf News',
    author: 'Ahmed Al-Rashid',
    publishedAt: '2026-09-08T09:00:00Z',
    readTime: 8,
    thumbnail: 'https://images.unsplash.com/photo-1614728853913-1e221a6572dd?w=800&h=600&fit=crop',
    tags: ['UAE', 'Mars', 'Space', 'Science', 'Exploration'],
    isBreaking: true,
    isFeatured: true,
    views: 567890,
  },
  {
    id: 'saudi-neom-city-2026',
    title: 'Saudi Arabia\'s NEOM City Opens First District, 100,000 Residents Move In',
    excerpt: 'Futuristic smart city becomes operational with 100% renewable energy and AI-powered infrastructure.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-emerald-600 dark:text-emerald-400">Riyadh, Saudi Arabia</strong> — Saudi Arabia's flagship <strong>NEOM project</strong> has reached a major milestone as "The Line" opens its first residential district, welcoming 100,000 residents to a city with zero cars, zero roads, and 100% renewable energy.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Arab News, Saudi Press Agency, Bloomberg, The National</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'Saudi Arabia',
    region: 'middle-east',
    source: 'Arab News',
    author: 'Fatima Al-Zahrani',
    publishedAt: '2026-09-07T11:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop',
    tags: ['Saudi Arabia', 'NEOM', 'Smart City', 'Technology', 'Future'],
    isBreaking: false,
    isFeatured: true,
    views: 432109,
  },
  {
    id: 'israel-water-tech-2026',
    title: 'Israel\'s Breakthrough Desalination Technology Solves Global Water Crisis',
    excerpt: 'New graphene-based method reduces energy consumption by 90%, making fresh water affordable for developing nations.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-blue-600 dark:text-blue-400">Tel Aviv, Israel</strong> — Israeli researchers have developed a <strong>revolutionary graphene-based desalination membrane</strong> that reduces the energy required to purify seawater by 90%, potentially solving the global freshwater crisis.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Haaretz, Times of Israel, Nature Water, Reuters</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'Israel',
    region: 'middle-east',
    source: 'Haaretz',
    author: 'David Cohen',
    publishedAt: '2026-09-06T08:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&h=600&fit=crop',
    tags: ['Israel', 'Water Technology', 'Innovation', 'Science', 'Desalination'],
    isBreaking: false,
    isFeatured: true,
    views: 298765,
  }
];

export default middleEastNews;