// components/latest-news.tsx
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function LatestNews() {
  return (
    <Card className="p-5">
      <ul className="space-y-3">
        <li className="border-b pb-2 last:border-0">
          <Link href="/artikel/penyebab-hp-restart-sendiri-dan-solusinya" className="hover:underline block">
            <time className="text-xs text-muted-foreground block">20 Des 2025</time>
            <span className="font-medium">HP Restart Sendiri? Ini Penyebab & Solusi</span>
          </Link>
        </li>
        <li className="border-b pb-2 last:border-0">
          <Link href="/artikel/cara-atasi-laptop-cepat-panas-overheating" className="hover:underline block">
            <time className="text-xs text-muted-foreground block">18 Des 2025</time>
            <span className="font-medium">Cara Atasi Laptop Cepat Panas</span>
          </Link>
        </li>
        <li>
          <Link href="/artikel/windows-11-24h2-resmi-fitur" className="hover:underline block">
            <time className="text-xs text-muted-foreground block">15 Des 2025</time>
            <span className="font-medium">Windows 11 24H2 Resmi Rilis</span>
          </Link>
        </li>
      </ul>
    </Card>
  );
}