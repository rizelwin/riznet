import { DemoNav } from '@/components/demo/DemoNav';
import { Instagram, Twitter, Mail, Github, ExternalLink, FileText, Code } from 'lucide-react';

export default function PersonalSiteDemo() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-blue-100 dark:selection:bg-blue-900">
      <DemoNav title="Personal Portfolio" />
      
      <main className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-8 overflow-hidden shadow-xl shadow-blue-500/20 ring-4 ring-white dark:ring-zinc-900">
            <img 
              src="https://placehold.co/400x400/2563eb/ffffff?text=R" 
              alt="Profile" 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Rizelwinhaner</h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 mb-8 max-w-lg mx-auto leading-relaxed">
            Digital Creator & Fullstack Developer based in Jakarta. Building the future of web, one pixel at a time.
          </p>
          
          <div className="flex justify-center gap-4 mb-12">
            {[Instagram, Twitter, Github, Mail].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-16 border-y border-zinc-100 dark:border-zinc-900 py-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">5+</div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Years Exp</div>
          </div>
          <div className="text-center border-x border-zinc-100 dark:border-zinc-900">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">40+</div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">100%</div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Commitment</div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code className="w-5 h-5 text-blue-500" /> Selected Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group p-6 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/5 transition-all cursor-pointer bg-white dark:bg-zinc-900">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                  <ExternalLink size={20} />
                </div>
                <span className="text-xs font-mono text-zinc-400">2026</span>
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">E-Commerce Redesign</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                Modernizing the shopping experience with Next.js and AI-driven recommendations.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px] font-medium">Next.js</span>
                <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px] font-medium">Tailwind</span>
              </div>
            </div>

            <div className="group p-6 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/5 transition-all cursor-pointer bg-white dark:bg-zinc-900">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600">
                  <FileText size={20} />
                </div>
                <span className="text-xs font-mono text-zinc-400">2025</span>
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">SaaS Dashboard UI</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                A comprehensive analytics platform for enterprise resource planning.
              </p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px] font-medium">React</span>
                <span className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px] font-medium">TypeScript</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 text-center border border-zinc-200 dark:border-zinc-800">
          <h3 className="font-bold text-xl mb-2">Let's Work Together</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">
            Available for freelance projects and full-time opportunities.
          </p>
          <button className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity">
            Send me an email
          </button>
        </div>
      </main>

      <footer className="text-center py-8 text-zinc-400 text-xs border-t border-zinc-100 dark:border-zinc-900">
        <p>© 2026 Rizelwinhaner. Built with ❤️ using Riz.Net Starter Plan.</p>
      </footer>
    </div>
  );
}