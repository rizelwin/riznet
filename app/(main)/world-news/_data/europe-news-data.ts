import { NewsArticle } from './news-data';

export const europeNews: NewsArticle[] = [
  {
    id: 'eu-ai-regulation-2026',
    title: 'EU Implements World\'s Strictest AI Regulations, Fines Up to €50 Billion',
    excerpt: 'European Union\'s AI Act comes into full effect, setting a global standard for artificial intelligence governance and safety.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-blue-600 dark:text-blue-400">Brussels, Belgium</strong> — The European Union has officially implemented the <strong>EU AI Act</strong>, marking the world's first comprehensive legal framework for artificial intelligence, with penalties for non-compliance reaching up to <strong>€50 billion or 7% of global turnover</strong>.</p>
        
        <div class="bg-gradient-to-r from-blue-50 to-yellow-50 dark:from-blue-950/30 dark:to-yellow-950/30 p-6 rounded-2xl border-l-4 border-blue-600 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">Key Provisions of the AI Act:</h4>
          <ul class="space-y-2 text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Unacceptable Risk:</strong> Complete ban on social scoring and real-time biometric identification in public spaces.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>High-Risk AI:</strong> Strict conformity assessments for AI used in healthcare, law enforcement, and critical infrastructure.</span>
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span><strong>Transparency:</strong> Mandatory labeling for AI-generated content and deepfakes.</span>
            </li>
          </ul>
        </div>

        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mt-8">The "Brussels Effect" Goes Digital</h3>
        <p class="text-slate-700 dark:text-slate-300 leading-relaxed">Just as the GDPR set the global standard for data privacy, the AI Act is expected to force multinational tech companies to adopt EU-compliant practices worldwide to maintain a single, unified codebase.</p>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>EuroNews, European Commission, Reuters, Financial Times</p>
        </div>
      </div>
    `,
    category: 'tech',
    country: 'Belgium',
    region: 'europe',
    source: 'EuroNews',
    author: 'Marie Dubois',
    publishedAt: '2026-09-09T08:00:00Z',
    readTime: 8,
    thumbnail: 'https://images.unsplash.com/photo-1526666923127-b2970f64b422?w=800&h=600&fit=crop',
    tags: ['EU', 'AI Regulation', 'Technology', 'Privacy', 'Law'],
    isBreaking: true,
    isFeatured: true,
    views: 567890,
  },
  {
    id: 'germany-renewable-energy-2026',
    title: 'Germany Achieves 100% Renewable Energy for First Time in History',
    excerpt: 'Historic milestone reached as wind and solar power meet the entire country\'s electricity demand for a full week.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-green-600 dark:text-green-400">Berlin, Germany</strong> — Germany has achieved a historic milestone in the global fight against climate change, running on <strong>100% renewable energy</strong> for seven consecutive days, powered entirely by wind, solar, and hydroelectric sources.</p>

        <div class="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 p-6 rounded-2xl border-l-4 border-green-500 my-6">
          <h4 class="font-semibold text-slate-900 dark:text-white mb-3">The Green Week by Numbers:</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Wind Power Contribution: <strong>65%</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Solar Power Contribution: <strong>25%</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>Hydro & Biomass: <strong>10%</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              <span>CO2 Emissions Avoided: <strong>4.2 million tons</strong></span>
            </div>
          </div>
        </div>

        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>Deutsche Welle, Federal Ministry for Economic Affairs, Clean Energy Wire</p>
        </div>
      </div>
    `,
    category: 'science',
    country: 'Germany',
    region: 'europe',
    source: 'Deutsche Welle',
    author: 'Hans Mueller',
    publishedAt: '2026-09-06T14:00:00Z',
    readTime: 7,
    thumbnail: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=600&fit=crop',
    tags: ['Germany', 'Renewable Energy', 'Climate', 'Green', 'Wind Power'],
    isBreaking: true,
    isFeatured: true,
    views: 678901,
  },
  {
    id: 'uk-nhs-ai-doctors-2026',
    title: 'UK NHS Deploys AI Doctors Nationwide, Wait Times Drop 60%',
    excerpt: 'National Health Service rolls out AI-powered diagnostic and triage system across 500 hospitals.',
    content: `
      <div class="space-y-6">
        <p class="text-lg leading-relaxed"><strong class="text-red-600 dark:text-red-400">London, UK</strong> — The National Health Service (NHS) has completed the nationwide rollout of its <strong>AI-powered diagnostic and triage system</strong>, deploying "virtual doctors" across 500 hospitals to handle initial patient assessments.</p>
        
        <div class="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-600 dark:text-slate-400">
          <p class="font-semibold mb-1">Sources:</p>
          <p>BBC News, NHS England, The Guardian, Nature Medicine</p>
        </div>
      </div>
    `,
    category: 'health',
    country: 'United Kingdom',
    region: 'europe',
    source: 'BBC News',
    author: 'James Wilson',
    publishedAt: '2026-09-04T11:00:00Z',
    readTime: 6,
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    tags: ['UK', 'NHS', 'AI Healthcare', 'Medical', 'Technology'],
    isBreaking: false,
    isFeatured: true,
    views: 423456,
  }
];

export default europeNews;