// lib/markdown-to-html.ts
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeStringify from 'rehype-stringify';
import rehypeHighlight from 'rehype-highlight';

// Register languages
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import bash from 'highlight.js/lib/languages/bash';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import json from 'highlight.js/lib/languages/json';

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('json', json);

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
  .use(remarkRehype, { allowDangerousHtml: false })
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: 'wrap',
    properties: {
      className: ['anchor'],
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
  .use(rehypeStringify, { allowDangerousHtml: false });

export async function markdownToHtml(markdown: string): Promise<string> {
  try {
    const result = await processor.process(markdown || '');
    return String(result.value);
  } catch (error) {
    console.error('Error in markdownToHtml:', error);
    return '<p>Maaf, konten tidak dapat ditampilkan.</p>';
  }
}