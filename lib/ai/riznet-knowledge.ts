// lib/ai/riznet-knowledge.ts
import { KNOWLEDGE_CONTENT } from './knowledge-content';

export interface Document {
  pageContent: string;
  metadata: Record<string, any>;
}

export async function searchKnowledge(query: string, k = 3): Promise<Document[]> {
  try {
    const content = KNOWLEDGE_CONTENT.trim();
    if (!content) {
      console.warn('[KB Search] Knowledge base kosong');
      return [];
    }

    const personalityMarker = '### AI Personality & Greetings';
    const [technicalContent] = content.split(personalityMarker);
    const sections = technicalContent
      .split(/\n#{2,3}\s+/)
      .slice(1) 
      .map(s => s.trim())
      .filter(Boolean);

    const docs: Document[] = sections.map((sec, i) => {
      const lines = sec.split('\n').filter(l => l.trim());
      if (lines.length === 0) return null;

      const title = lines[0].trim();
      const body = lines.slice(1).join('\n').trim();

      if (title.includes('AI Personality') || title.includes('About Riz.Net')) {
        return null;
      }

      return {
        pageContent: `### ${title}\n${body}`,
        metadata: { id: i, title, source: 'riznet-kb' },
      };
    }).filter(Boolean) as Document[];

    if (docs.length === 0) {
      return [];
    }


    const lowerQuery = query.toLowerCase();
    const keywords = lowerQuery.split(/\s+/).filter(w => w.length > 2 && !/^[0-9]+$/.test(w));

    const scored = docs.map(doc => {
      const lowerContent = doc.pageContent.toLowerCase();
      const lowerTitle = doc.metadata.title.toLowerCase();
      let score = 0;

      keywords.forEach(kw => {
        if (lowerTitle.includes(kw)) score += 2;
        if (lowerContent.includes(kw)) score += 1;
      });


      if (/(hp|smartphone|handphone|ponsel)/i.test(query) && /(hp|smartphone|handphone|ponsel)/i.test(lowerTitle)) score += 2;
      if (/(laptop|notebook|komputer)/i.test(query) && /(laptop|thermal|cpu|kipas|overheat)/i.test(lowerContent)) score += 2;
      if (/(air|water|basah|kemasukan)/i.test(query) && /(air|water|korosi|basah)/i.test(lowerContent)) score += 3;
      if (/(panas|overheat|kepanasan)/i.test(query) && /(panas|thermal|overheat|kipas)/i.test(lowerContent)) score += 3;
      if (/(garansi|backup|data)/i.test(query) && /(garansi|backup|data)/i.test(lowerContent)) score += 2;

      return { doc, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, k)
      .map(item => item.doc);
      
  } catch (err) {
    console.warn('[KB Search] Error:', err);
    return [];
  }
}