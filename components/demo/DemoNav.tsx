// components/demo/DemoNav.tsx
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function DemoNav({ title }: { title: string }) {
  return (
    <div className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link href="/demo" className="text-zinc-500 hover:text-black transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <span className="font-bold text-sm uppercase tracking-wider text-zinc-400">Live Preview:</span>
        <span className="font-semibold">{title}</span>
      </div>
      <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
        Interactive Mode
      </div>
    </div>
  );
}