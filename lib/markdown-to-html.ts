// lib/markdown-to-html.ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeStringify from 'rehype-stringify';
import rehypeHighlight from 'rehype-highlight';

import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import bash from 'highlight.js/lib/languages/bash';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import json from 'highlight.js/lib/languages/json';
import powershell from 'highlight.js/lib/languages/powershell';
import sql from 'highlight.js/lib/languages/sql';
import markdown from 'highlight.js/lib/languages/markdown';
import ini from 'highlight.js/lib/languages/ini';
import yaml from 'highlight.js/lib/languages/yaml';
import python from 'highlight.js/lib/languages/python';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('json', json);
hljs.registerLanguage('powershell', powershell);
hljs.registerLanguage('ps1', powershell);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('md', markdown);
hljs.registerLanguage('ini', ini);
hljs.registerLanguage('toml', ini);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('yml', yaml);
hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);

function highlight(code: string, lang: string) {
  if (!lang) return code;
  try {
    const result = hljs.highlight(code, { language: lang });
    return result.value;
  } catch {
    return code;
  }
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: 'append',
    properties: {
      className: [
        'heading-anchor',
        'no-underline',
        'ml-2',
        'text-slate-400',
        'hover:text-blue-500',
        'opacity-0',
        'group-hover:opacity-100',
        'transition-opacity',
      ],
      ariaLabel: 'Tautan ke bagian ini',
    },
    content: {
      type: 'text',
      value: '#',
    },
  })
  .use(rehypeExternalLinks, {
    target: '_blank',
    rel: ['noopener', 'noreferrer', 'nofollow'],
    properties: {
      className: [
        'text-blue-600',
        'dark:text-blue-400',
        'underline',
        'underline-offset-4',
        'hover:text-blue-700',
        'dark:hover:text-blue-300',
        'transition-colors',
      ],
    },
  })
  .use(rehypeHighlight, {
    detect: false,
    ignoreMissing: true,
    highlight,
  })
  .use(rehypeStringify, {
    allowDangerousHtml: true,
    closeSelfClosing: true,
    closeEmptyElements: true,
  });

export async function markdownToHtml(markdown: string): Promise<string> {
  try {
    if (!markdown || markdown.trim() === '') {
      return '<p class="text-zinc-500 italic text-center py-8">Konten artikel tidak tersedia.</p>';
    }

    const result = await processor.process(markdown);
    let html = String(result.value);

    html = html.replace(
      /<iframe([^>]*?)src="https:\/\/(?:www\.)?youtube\.com\/embed\/([^"]+)"([^>]*?)><\/iframe>/gi,
      (_match, before, videoId, after) => {
        return `
          <div class="my-8 w-full max-w-4xl mx-auto overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-lg">
            <div class="relative w-full aspect-video">
              <iframe
                ${before}
                src="https://www.youtube.com/embed/${videoId}"
                ${after}
                class="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                loading="lazy"
                title="YouTube video player"
              ></iframe>
            </div>
          </div>
        `;
      }
    );

    html = html.replace(
      /<table(\s*[^>]*)>/gi,
      `<div class="my-8 w-full overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 shadow-sm">
        <table class="w-full text-left text-sm border-collapse" $1>`
    );
    html = html.replace(/<\/table>/gi, '</table></div>');

    html = html.replace(
      /<blockquote(\s*[^>]*)>/gi,
      `<blockquote class="my-6 pl-4 border-l-4 border-blue-500 dark:border-blue-400 bg-blue-50/40 dark:bg-blue-950/20 py-3 pr-4 rounded-r-xl italic text-zinc-700 dark:text-zinc-300" $1>`
    );

    html = html.replace(
      /<pre(\s*[^>]*)><code/gi,
      `<pre class="my-6 overflow-x-auto rounded-2xl bg-zinc-900 p-4 sm:p-5 text-sm font-mono text-zinc-100 border border-zinc-800 shadow-md leading-relaxed" $1><code`
    );

    html = html.replace(
      /<code(?! class)/gi,
      '<code class="px-1.5 py-0.5 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-pink-600 dark:text-pink-400 border border-zinc-200 dark:border-zinc-700"'
    );

    html = html.replace(
      /<img(\s+[^>]*?)>/gi,
      `<figure class="my-8 flex flex-col items-center">
        <img $1 loading="lazy" decoding="async" class="rounded-2xl max-w-full h-auto border border-zinc-200 dark:border-zinc-800 shadow-md transition-all hover:scale-[1.01]" />
      </figure>`
    );

    return html;
  } catch (error) {
    console.error('Error in markdownToHtml:', error);
    return `
      <div class="my-8 rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-center text-red-600 dark:text-red-400">
        <p class="font-semibold text-base mb-1">Gagal Menampilkan Format Artikel</p>
        <p class="text-sm opacity-90">Terjadi kesalahan rendering teks. Silakan muat ulang halaman.</p>
      </div>
    `;
  }
}

export function extractYouTubeVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

export function createYouTubeEmbed(videoId: string, title: string = 'YouTube video'): string {
  return `
    <div class="my-8 w-full max-w-4xl mx-auto overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-lg">
      <div class="relative w-full aspect-video">
        <iframe 
          src="https://www.youtube.com/embed/${videoId}" 
          title="${title}"
          class="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  `;
}

export function autolinkUrls(text: string): string {
  const urlPattern = /(https?:\/\/[^\s<]+)/g;
  return text.replace(
    urlPattern,
    '<a href="$1" class="text-blue-600 dark:text-blue-400 underline underline-offset-4 hover:text-blue-700 dark:hover:text-blue-300 transition-colors" target="_blank" rel="noopener noreferrer">$1</a>'
  );
}
