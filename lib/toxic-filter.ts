export type ToxicSeverity = 0 | 1 | 2;

export interface ToxicMatch {
  word: string;
  severity: ToxicSeverity;
  pattern: string;
}

export interface ToxicFilterResult {
  isToxic: boolean;
  matches: ToxicMatch[];
  maxSeverity: ToxicSeverity;
  sanitizedContent: string;
}

export const DEFAULT_TOXIC_PATTERNS: Array<{ pattern: string; severity: ToxicSeverity }> = [
  { pattern: '\\b(anjing|anjg|ajg|anj)\\b', severity: 1 },
  { pattern: '\\b(babi|bngst|bangsat)\\b', severity: 1 },
  { pattern: '\\b(tolol|idiot|goblok|bodoh)\\b', severity: 1 },
  { pattern: '\\b(kontol|kentol|ntl)\\b', severity: 2 },
  { pattern: '\\b(setan|lacur|pelacur)\\b', severity: 2 },
  { pattern: '\\b(brengsek|brengsekk)\\b', severity: 1 },
  { pattern: '\\b(negara dilindungi|sara|suku|agama)\\b', severity: 2 },
  { pattern: '\\b(bunuh|bomber|teror)\\b', severity: 2 },
  { pattern: '\\b(pelecehan|perkosa|hamil di luar)\\b', severity: 2 },
];

export function buildRegexFromPattern(pattern: string): RegExp {
  return new RegExp(pattern, 'gi');
}

export function analyzeToxicity(
  content: string,
  customPatterns: Array<{ pattern: string; severity: ToxicSeverity }> = DEFAULT_TOXIC_PATTERNS
): ToxicFilterResult {
  const normalizedContent = content.toLowerCase().trim();
  const matches: ToxicMatch[] = [];
  let maxSeverity: ToxicSeverity = 0;
  let sanitizedContent = content;

  for (const { pattern, severity } of customPatterns) {
    try {
      const regex = buildRegexFromPattern(pattern);
      const found = normalizedContent.match(regex);

      if (found) {
        for (const match of found) {
          const alreadyExists = matches.some((m) => m.word === match);
          if (!alreadyExists) {
            matches.push({ word: match, severity, pattern });
            if (severity > maxSeverity) {
              maxSeverity = severity;
            }
          }
        }
      }
    } catch {
      continue;
    }
  }

  if (maxSeverity === 2) {
    sanitizedContent = '[Komentar dihapus otomatis oleh sistem moderasi]';
  } else if (maxSeverity === 1) {
    sanitizedContent = content;
  }

  return {
    isToxic: matches.length > 0,
    matches,
    maxSeverity,
    sanitizedContent,
  };
}

export function getToxicStatusFromSeverity(severity: ToxicSeverity): 'approved' | 'hidden' | 'deleted' {
  if (severity === 2) return 'deleted';
  if (severity === 1) return 'hidden';
  return 'approved';
}

export function extractToxicWords(content: string): string[] {
  const result = analyzeToxicity(content);
  return result.matches.map((m) => m.word);
}