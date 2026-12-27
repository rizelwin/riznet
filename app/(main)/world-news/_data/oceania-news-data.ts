import { NewsArticle } from './news-data';

export const oceaniaNews: NewsArticle[] = [
  {
    id: 'australia-quantum-internet-2026',
    title: 'Australia Launches World\'s First Quantum Internet Network',
    excerpt: 'Revolutionary unhackable communication system connects Sydney, Melbourne, and Canberra using entangled photons.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-indigo-600 dark:text-indigo-400">Sydney, Australia</strong> — Australia has achieved a historic milestone in cybersecurity and telecommunications by launching the <strong>world's first operational quantum internet network</strong>, connecting major cities via unhackable quantum entanglement.</p>
        
        <div class="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-6 rounded-2xl border-l-4 border-indigo-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Network Capabilities:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Unhackable Security:</strong> Based on quantum key distribution (QKD), any interception attempt instantly destroys the data.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Initial Nodes:</strong> Secure links established between government facilities in Sydney, Melbourne, and Canberra.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Future Expansion:</strong> Commercial rollout planned for major financial institutions by 2028.</span>
            </li>
          </ul>
        </div>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Sydney Morning Herald, CSIRO, Australian Financial Review, Nature</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'Australia',
    region: 'oceania',
    source: 'Sydney Morning Herald',
    author: 'Emma Thompson',
    publishedAt: '2026-09-08T06:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    tags: ['Australia', 'Quantum Internet', 'Technology', 'Security', 'Cybersecurity'],
    isBreaking: true,
    isFeatured: true,
    views: 345678,
  },
  {
    id: 'new-zealand-carbon-negative-2026',
    title: 'New Zealand Becomes World\'s First Carbon-Negative Country',
    excerpt: 'Nation removes more CO2 from the atmosphere than it emits, setting a new global standard for climate action.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-green-600 dark:text-green-400">Wellington, New Zealand</strong> — New Zealand has officially become the <strong>world's first carbon-negative country</strong>, removing more carbon dioxide from the atmosphere than it produces, thanks to massive reforestation efforts and innovative agricultural technology.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>NZ Herald, Stuff.co.nz, New Zealand Ministry for the Environment, Reuters</p>
        </div>
      </div>
    `,
    category: 'politics',
    country: 'New Zealand',
    region: 'oceania',
    source: 'NZ Herald',
    author: 'James Mitchell',
    publishedAt: '2026-09-06T04:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1469521669194-babb45f83544?w=800&h=600&fit=crop',
    tags: ['New Zealand', 'Climate', 'Carbon Negative', 'Environment', 'Green'],
    isBreaking: false,
    isFeatured: true,
    views: 276543,
  }
];

export default oceaniaNews;