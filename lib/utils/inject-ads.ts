// lib/utils/inject-ads.ts
import { ADSTERRA_CONFIG } from '@/lib/ads-config';

function generateInlineAdHtml(slotIndex: number): string {
  const unit = ADSTERRA_CONFIG.UNITS.BANNER_300x250;

  const iframeDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; overflow: hidden; }
  </style>
</head>
<body>
  <script type="text/javascript">
    atOptions = {
      'key' : '${unit.key}',
      'format' : 'iframe',
      'height' : ${unit.height},
      'width' : ${unit.width},
      'params' : {}
    };
  </script>
  <script type="text/javascript" src="${unit.invokeUrl}"></script>
</body>
</html>`.replace(/"/g, '&quot;');

  return `
    <div class="not-prose adsterra-inline-wrapper my-8 flex flex-col items-center justify-center w-full clear-both" data-ad-slot="inline-${slotIndex}">
      <div class="relative w-full max-w-[320px] min-h-[250px] bg-slate-50 dark:bg-zinc-900/40 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800 flex flex-col items-center justify-center p-2 shadow-sm">
        <span class="text-[10px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-2">Advertisement</span>
        <iframe
          srcdoc="${iframeDoc}"
          width="${unit.width}"
          height="${unit.height}"
          style="border:0; overflow:hidden; width:${unit.width}px; height:${unit.height}px;"
          loading="lazy"
          scrolling="no"
          title="Advertisement Slot ${slotIndex}"
        ></iframe>
      </div>
    </div>
  `;
}

export function injectAdsIntoContent(html: string): string {
  if (!html || typeof html !== 'string') return html;

  const paragraphMatches: number[] = [];
  const regex = /<\/p>/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    paragraphMatches.push(match.index + match[0].length);
  }

  const totalParagraphs = paragraphMatches.length;
  if (totalParagraphs === 0) return html;

  let targetSlots: number[] = [];

  if (totalParagraphs <= 3) {
    targetSlots = [totalParagraphs];
  } else if (totalParagraphs <= 6) {
    targetSlots = [2, totalParagraphs];
  } else if (totalParagraphs <= 10) {
    targetSlots = [2, Math.floor(totalParagraphs / 2), totalParagraphs];
  } else if (totalParagraphs <= 16) {
    targetSlots = [
      2,
      Math.floor(totalParagraphs * 0.4),
      Math.floor(totalParagraphs * 0.7),
      totalParagraphs,
    ];
  } else {
    const step = Math.floor(totalParagraphs / 5);
    targetSlots = [
      2,
      step * 2,
      step * 3,
      step * 4,
      totalParagraphs - 1,
    ];
  }

  const uniqueSlots = Array.from(new Set(targetSlots))
    .filter((slot) => slot >= 1 && slot <= totalParagraphs)
    .sort((a, b) => b - a);

  let updatedHtml = html;
  let adNumber = uniqueSlots.length;

  for (const pIndex of uniqueSlots) {
    const insertPosition = paragraphMatches[pIndex - 1];
    if (insertPosition !== undefined) {
      const adMarkup = '\n' + generateInlineAdHtml(adNumber) + '\n';
      updatedHtml =
        updatedHtml.slice(0, insertPosition) +
        adMarkup +
        updatedHtml.slice(insertPosition);
      adNumber--;
    }
  }

  return updatedHtml;
}
