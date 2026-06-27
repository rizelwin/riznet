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
  } catch (err) {
    console.warn(`Failed to highlight code block with language: ${lang}`);
    return code;
  }
}

const processor = unified()
 
  .use(remarkParse)
  
 
  .use(remarkGfm)
  
 
  .use(remarkRehype, { allowDangerousHtml: true })
  
 
  .use(rehypeSlug)
  
 
  .use(rehypeAutolinkHeadings, {
    behavior: 'wrap',
    properties: {
      className: ['heading-anchor'],
      ariaHidden: 'true',
      tabIndex: -1,
    },
  })
  
  
  .use(rehypeExternalLinks, {
    target: '_blank',
    rel: ['noopener', 'noreferrer', 'nofollow'],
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
      return '<p class="text-gray-500 italic">Konten tidak tersedia.</p>';
    }

    const result = await processor.process(markdown);
    let html = String(result.value);

  
    html = html.replace(
      /<iframe([^>]*?)src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"([^>]*?)><\/iframe>/g,
      (match, before, videoId, after) => {
        return `<div class="youtube-embed-wrapper">
          <iframe${before}src="https://www.youtube.com/embed/${videoId}"${after} loading="lazy"></iframe>
        </div>`;
      }
    );

   
    html = html.replace(
      /<iframe([^>]*?)src="https:\/\/youtube\.com\/embed\/([^"]+)"([^>]*?)><\/iframe>/g,
      (match, before, videoId, after) => {
        return `<div class="youtube-embed-wrapper">
          <iframe${before}src="https://www.youtube.com/embed/${videoId}"${after} loading="lazy"></iframe>
        </div>`;
      }
    );

  
    html = html.replace(/<table>/g, '<table class="markdown-table">');

   
    html = html.replace(/<blockquote>/g, '<blockquote class="markdown-blockquote">');

    
    html = html.replace(/<pre><code/g, '<pre class="markdown-code-block"><code');

   
    html = html.replace(/<code(?! class)/g, '<code class="markdown-inline-code"');

   
    html = html.replace(/<img /g, '<img class="markdown-image" loading="lazy" ');

 
    html = html.replace(/<a /g, '<a class="markdown-link" ');

 
    html = html.replace(/<ul>/g, '<ul class="markdown-list">');
    html = html.replace(/<ol>/g, '<ol class="markdown-list-ordered">');

 
    html = html.replace(/<p>/g, '<p class="markdown-paragraph">');

    return html;
  } catch (error) {
    console.error('Error in markdownToHtml:', error);
    return '<div class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800"><p class="font-semibold">Error:</p><p>Maaf, konten tidak dapat ditampilkan. Silakan refresh halaman.</p></div>';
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
  return `<div class="youtube-embed-wrapper">
    <iframe 
      src="https://www.youtube.com/embed/${videoId}" 
      title="${title}"
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      allowfullscreen
      loading="lazy"
    ></iframe>
  </div>`;
}


export function autolinkUrls(text: string): string {
  const urlPattern = /(https?:\/\/[^\s<]+)/g;
  return text.replace(urlPattern, '<a href="$1" class="markdown-link" target="_blank" rel="noopener noreferrer">$1</a>');
}