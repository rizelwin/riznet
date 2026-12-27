import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAllArticles } from '@/lib/articles';
import { getFollowStatus } from '@/lib/actions/follow-author';
import FollowButton from '@/components/author/FollowButton';
import { 
  Award, 
  Briefcase, 
  Calendar, 
  Clock, 
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Globe,
  Mail,
  MessageSquare
} from 'lucide-react';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

interface AuthorData {
  slug: string;
  name: string;
  bio: string;
  expertise: string[];
  certifications: string[];
  yearsExperience: number;
  avatarUrl: string;
  verified: boolean;
}

const AUTHORS_DB: Record<string, AuthorData> = {
  rizelwinhaner: {
    slug: 'rizelwinhaner',
    name: 'Rizelwinhaner',
    bio: 'Founder & Lead Technician at Riz.Net Official with over a decade of hands-on experience in laptop repair, smartphone troubleshooting, and data recovery. Certified Apple and Microsoft repair specialist dedicated to solving complex technical issues for clients across Jakarta and beyond.',
    expertise: ['Laptop Repair', 'Data Recovery', 'iPhone Troubleshooting', 'Android Systems', 'Windows OS'],
    certifications: ['Apple Certified Mac Technician', 'Microsoft Certified Professional', 'CompTIA A+'],
    yearsExperience: 10,
    avatarUrl: '/assets/foto-teknisi.webp',
    verified: true,
  },
};

export function generateStaticParams() {
  return Object.keys(AUTHORS_DB).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const author = AUTHORS_DB[slug];
  
  if (!author) return {};

  return {
    title: `${author.name} - Technical Expert & Repair Specialist | Riz.Net`,
    description: `${author.bio.substring(0, 150)}... Read articles and guides by ${author.name}.`,
    openGraph: {
      type: 'profile',
      title: `${author.name} - Expert Profile`,
      description: author.bio,
      images: [{ url: `${BASE_URL}${author.avatarUrl}`, width: 400, height: 400 }],
    },
  };
}

export default async function AuthorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const author = AUTHORS_DB[slug];
  
  if (!author) notFound();

  const followData = await getFollowStatus(author.slug).catch(() => ({ 
    isFollowing: false, 
    followersCount: 0 
  }));

  const allArticles = getAllArticles();
  const authorArticles = allArticles
    .filter(a => a.author?.toLowerCase().replace(/\s+/g, '') === author.slug || a.author === author.name)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${BASE_URL}/author/${author.slug}`,
    image: `${BASE_URL}${author.avatarUrl}`,
    description: author.bio,
    jobTitle: 'Lead Technician & Founder',
    worksFor: { '@type': 'Organization', name: 'Riz.Net Official', url: BASE_URL },
    knowsAbout: author.expertise,
    hasCredential: author.certifications.map(c => ({ '@type': 'EducationalOccupationalCredential', name: c })),
    yearsOfExperience: author.yearsExperience,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-4 space-y-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                  <Image
                    src={author.avatarUrl}
                    alt={author.name}
                    fill
                    className="object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    priority
                  />
                </div>
                {author.verified && (
                  <div className="absolute -bottom-3 -right-3 bg-[#0a0a0a] p-1 rounded-full">
                    <div className="bg-blue-500 rounded-full p-2 shadow-lg ring-4 ring-[#0a0a0a]">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center">
                  <div className="text-2xl font-bold text-white mb-1">{author.yearsExperience}+</div>
                  <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Years Exp.</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center">
                  <div className="text-2xl font-bold text-white mb-1">{authorArticles.length}</div>
                  <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Articles</div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-full">
                  <FollowButton 
                    authorSlug={author.slug} 
                    initialFollowersCount={followData.followersCount} 
                    initialIsFollowing={followData.isFollowing} 
                  />
                </div>
                
                <Link 
                  href="/rizelwinhaner"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 font-medium transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Who Am I & Contact
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.1]">
                    {author.name}
                  </h1>
                  <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-3xl">
                    {author.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> Core Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {author.expertise.map((exp, idx) => (
                      <Badge 
                        key={idx} 
                        variant="secondary" 
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors text-sm font-medium"
                      >
                        {exp}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> Certifications
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {author.certifications.map((cert, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400"
                      >
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-3">
                  <Globe className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Semua artikel oleh <span className="text-white font-medium">{author.name}</span> mengikuti 
                    <Link href="/legal/editorial-policy" className="text-blue-400 hover:underline ml-1">
                      standar editorial ketat
                    </Link> Riz.Net untuk akurasi teknis dan keamanan informasi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Badge className="mb-4 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border-purple-500/20 font-medium">
                <BookOpen className="w-3 h-3 mr-1.5"/> Published Works
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Technical Guides by {author.name}
              </h2>
              <p className="text-zinc-400 mt-2">
                {authorArticles.length} in-depth articles covering hardware repair and system optimization.
              </p>
            </div>
          </div>

          {authorArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {authorArticles.map((article) => (
                <Link key={article.slug} href={`/${article.slug}`} className="group block">
                  <Card className="h-full p-0 overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="relative aspect-video overflow-hidden bg-zinc-900">
                      <Image
                        src={article.thumbnail || `/og/${article.slug}.webp`}
                        alt={article.title}
                        width={400}
                        height={225}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="font-bold text-lg text-white group-hover:text-blue-400 line-clamp-2 transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-zinc-500 font-medium">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {article.readingTime || 5} min read
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-blue-400" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-16 text-center border-dashed border-2 border-white/10 bg-white/5">
              <div className="max-w-md mx-auto space-y-4">
                <BookOpen className="w-12 h-12 mx-auto text-zinc-600" />
                <h3 className="text-xl font-semibold text-white">No articles published yet</h3>
                <p className="text-zinc-400">
                  Check back soon for new technical guides and tutorials from {author.name}.
                </p>
              </div>
            </Card>
          )}
        </section>

      </main>
    </div>
  );
}