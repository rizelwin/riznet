import { RIZGATES_SEO_TAGS } from '@/lib/constants/seo-tags';

import { indonesiaNews } from './indonesia-news-data';
import { asiaNews } from './asia-news-data';
import { europeNews } from './europe-news-data';
import { americasNews } from './americas-news-data';
import { middleEastNews } from './middle-east-news-data';
import { africaNews } from './africa-news-data';
import { oceaniaNews } from './oceania-news-data';

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  country: string;
  region: 'asia' | 'europe' | 'americas' | 'middle-east' | 'africa' | 'oceania' | 'indonesia';
  source: string;
  author: string;
  editedBy?: string;
  publishedAt: string;
  readTime: number;
  thumbnail: string;
  tags: string[];
  isBreaking?: boolean;
  isFeatured?: boolean;
  views: number;
}

export const regions = [
  { id: 'all', name: 'Global', flag: '', color: 'from-blue-500 to-purple-600' },
  { id: 'indonesia', name: 'Indonesia', flag: '🇮🇩', color: 'from-red-600 to-white' },
  { id: 'asia', name: 'Asia', flag: '', color: 'from-red-500 to-orange-500' },
  { id: 'europe', name: 'Europe', flag: '🇪🇺', color: 'from-blue-500 to-cyan-500' },
  { id: 'americas', name: 'Americas', flag: '', color: 'from-emerald-500 to-teal-500' },
  { id: 'middle-east', name: 'Middle East', flag: '', color: 'from-amber-500 to-yellow-500' },
  { id: 'africa', name: 'Africa', flag: '', color: 'from-lime-500 to-green-500' },
  { id: 'oceania', name: 'Oceania', flag: '', color: 'from-indigo-500 to-blue-500' },
];

export const categories = [
  { id: 'all', name: 'All News' },
  { id: 'politics', name: 'Politics' },
  { id: 'economy', name: 'Economy' },
  { id: 'tech', name: 'Technology' },
  { id: 'sports', name: 'Sports' },
  { id: 'science', name: 'Science' },
  { id: 'health', name: 'Health' },
  { id: 'entertainment', name: 'Entertainment' },
];

const getTags = (...specificTags: string[]) => {
  const globalTags = RIZGATES_SEO_TAGS?.visible || [];
  return Array.from(new Set([...specificTags, ...globalTags]));
};

export const worldNews: NewsArticle[] = [
  ...indonesiaNews,
  ...asiaNews,
  ...europeNews,
  ...americasNews,
  ...middleEastNews,
  ...africaNews,
  ...oceaniaNews,
];

export const liveTicker = [
  { text: '🇮🇩 IKN Nusantara resmi beroperasi, 50.000 ASN mulai pindah', priority: 'high' },
  { text: ' Ekonomi Indonesia tumbuh 5,8%, tertinggi di kawasan ASEAN', priority: 'high' },
  { text: '🇯🇵 7.8 magnitude earthquake strikes Japan, tsunami warning active', priority: 'high' },
  { text: ' Timnas U-20 Indonesia lolos ke 16 besar Piala Dunia', priority: 'high' },
  { text: ' OpenAI launches GPT-6 with human-level reasoning capabilities', priority: 'high' },
  { text: ' Tesla Robotaxi fleet goes live in 10 major US cities', priority: 'medium' },
  { text: '🇪🇺 EU implements world\'s strictest AI regulations, fines up to €50B', priority: 'high' },
  { text: '🇮🇳 India successfully launches first module of Bharatiya Space Station', priority: 'medium' },
  { text: '🇦🇪 UAE announces ambitious permanent Mars colony project by 2035', priority: 'medium' },
  { text: '🇳🇬 Nigeria becomes Africa\'s largest tech hub with $10B investment', priority: 'low' },
];

export const trendingTopics = [
  { tag: '#GPT6', count: '2.4M', trend: '+145%' },
  { tag: '#IKN', count: '1.2M', trend: '+450%' },
  { tag: '#JapanEarthquake', count: '1.8M', trend: '+890%' },
  { tag: '#Robotaxi', count: '1.5M', trend: '+300%' },
  { tag: '#TimnasIndonesia', count: '987K', trend: '+678%' },
  { tag: '#RenewableEnergy', count: '850K', trend: '+234%' },
  { tag: '#MarsColony', count: '720K', trend: '+567%' },
  { tag: '#QuantumComputing', count: '540K', trend: '+120%' },
];

export const marketData = [
  { symbol: 'IHSG', value: '7,456.78', change: '+1.2%', up: true },
  { symbol: 'S&P 500', value: '5,847.32', change: '+0.8%', up: true },
  { symbol: 'Nikkei 225', value: '38,234.56', change: '-0.5%', up: false },
  { symbol: 'USD/IDR', value: '15,234', change: '-0.1%', up: false },
  { symbol: 'Bitcoin', value: '$150,234', change: '+8.67%', up: true },
  { symbol: 'Gold', value: '$2,450.10', change: '+0.3%', up: true },
];