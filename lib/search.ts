export type SearchDocType =
  "Country guide" | "Scholarship" | "Resource" | "Page";

export type SearchDoc = {
  title: string;
  description: string;
  url: string;
  type: SearchDocType;
  lang: "en" | "uz";
  titleLang?: "en" | "uz";
  /** Plain-text body used for matching, truncated to keep the index small. */
  body: string;
  /** Result grouping label: country name, or Scholarships / Resources / Pages. */
  group: string;
  /** Chapter labels, section headings, and alternate names a reader may search for. */
  keywords?: string;
  topics?: { id: string; text: string; preview: string }[];
};

export type RankedSearchDoc = {
  doc: SearchDoc;
  score: number;
  topic?: NonNullable<SearchDoc["topics"]>[number];
};

export type SearchGroup = {
  label: string;
  results: RankedSearchDoc[];
};

const TYPE_WEIGHT: Record<SearchDocType, number> = {
  "Country guide": 5,
  Scholarship: 3,
  Resource: 2,
  Page: 1,
};

const wordPattern = /[\p{L}\p{M}\p{N}]+/gu;
const commonQueryWords = new Set(["va", "uçun", "bilan"]);

const CHARACTER_FOLDS: Record<string, string> = {
  ö: "o",
  ğ: "g",
  "'": "",
  "’": "",
  "‘": "",
  ʻ: "",
  ʼ: "",
  "`": "",
  ʹ: "",
  "\u0307": "",
  "i\u0307": "i",
};

/** Match common Uzbek typing against the site's published spelling. */
function normalizedText(value: string) {
  const offsets: number[] = [];
  let text = "";
  const pattern = /[og]['’‘ʻʼ`ʹ]|sh|ch|[\s\S]/giu;
  for (const match of value.matchAll(pattern)) {
    const raw = match[0].toLowerCase();
    const replacement =
      raw === "sh"
        ? "ş"
        : raw === "ch"
          ? "ç"
          : raw.length === 2 && (raw[0] === "o" || raw[0] === "g")
            ? raw[0]
            : (CHARACTER_FOLDS[raw] ?? raw);
    for (const char of replacement) {
      text += char;
      offsets.push(match.index);
    }
  }
  offsets.push(value.length);
  return { text, offsets };
}

export function normalizeSearch(value: string): string {
  // Ranking needs only text; reserve the original-character offsets for excerpts
  // and highlights. These replacements avoid allocating an offset per character.
  return value
    .toLowerCase()
    .replace(/[og]['’‘ʻʼ`ʹ]/g, (match) => match[0])
    .replace(/sh/g, "ş")
    .replace(/ch/g, "ç")
    .replace(/[öğ'’‘ʻʼ`ʹ\u0307]/g, (character) => CHARACTER_FOLDS[character]);
}

export function tokenizeQuery(query: string): string[] {
  return normalizeSearch(query).match(wordPattern) ?? [];
}

/** Match common forms such as vizasi → viza and universitetlari → universitet. */
function baseWord(token: string): string {
  const base = token
    .replace(/(?:ning|dan|ga|da|ni)$/u, "")
    .replace(/(?:lari?|(?<=[aeiou])si)$/u, "");
  return base.length >= 3 ? base : token;
}

function wordMatch(words: string[], token: string, base: string): number {
  if (words.includes(token)) return 4;
  const prefixes = words.filter((word) => word.startsWith(base));
  if (prefixes.some((word) => baseWord(word) === base)) return 3;
  return prefixes.length > 0 ? 1 : 0;
}

export function scoreDoc(doc: SearchDoc, tokens: string[]): number {
  const fields = [
    { words: tokenizeQuery(doc.title), weight: 12 },
    { words: tokenizeQuery([doc.keywords, ...(doc.topics ?? []).map(topic => topic.text)].join(" ")), weight: 9 },
    { words: tokenizeQuery(doc.description), weight: 5 },
    { words: tokenizeQuery(doc.body), weight: 2 },
  ];
  let score = 0;
  for (const token of tokens) {
    const base = baseWord(token);
    const match = Math.max(
      ...fields.map(({ words, weight }) => wordMatch(words, token, base) * weight),
    );
    if (!match) return 0;
    score += match;
  }
  return score > 0 ? score + TYPE_WEIGHT[doc.type] : 0;
}

export function excerpt(doc: SearchDoc, tokens: string[]): string {
  const body = doc.body;
  const { text: lower, offsets } = normalizedText(body);
  const words = Array.from(lower.matchAll(wordPattern));
  for (const token of tokens) {
    const base = baseWord(token);
    const word =
      words.find(([word]) => word === token) ??
      words.find(([word]) => word.startsWith(base));
    if (word) {
      const start = Math.max(0, offsets[word.index] - 60);
      const end = Math.min(body.length, offsets[word.index] + 120);
      return `${start > 0 ? "…" : ""}${body.slice(start, end).trim()}${end < body.length ? "…" : ""}`;
    }
  }
  return doc.description;
}

function matchingTopic(doc: SearchDoc, query: string[]) {
  if (!doc.topics?.length) return;
  // Country and chapter terms establish context. The remaining terms locate the topic.
  const context = tokenizeQuery([doc.title, doc.group, doc.keywords].join(" "));
  const specific = query.filter(token => !wordMatch(context, token, baseWord(token)));
  if (!specific.length) return;

  let best: RankedSearchDoc["topic"];
  let bestScore = 0;
  for (const topic of doc.topics) {
    const words = tokenizeQuery(topic.text);
    const matches = specific.map(token => wordMatch(words, token, baseWord(token)));
    if (matches.includes(0)) continue;
    const score = matches.reduce((sum, match) => sum + match, 0);
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
}

export function rankResults(
  index: SearchDoc[],
  tokens: string[],
): RankedSearchDoc[] {
  const keyTerms = tokens.filter((token) => !commonQueryWords.has(token));
  const query = keyTerms.length > 0 ? keyTerms : tokens;
  const scored: RankedSearchDoc[] = [];
  for (const doc of index) {
    const score = scoreDoc(doc, query);
    if (!score) continue;
    const topic = matchingTopic(doc, query);
    scored.push({ doc, score: score + (topic ? 4 : 0), topic });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 20);
}

/** Put the best result from each group ahead of related matches. */
export function groupResults(ranked: RankedSearchDoc[]): SearchGroup[] {
  const buckets = new Map<string, RankedSearchDoc[]>();
  for (const item of ranked) {
    const list = buckets.get(item.doc.group) ?? [];
    list.push(item);
    buckets.set(item.doc.group, list);
  }

  const groups = Array.from(buckets, ([label, results]) => ({ label, results }));
  if (groups.length < 2 || groups.length === ranked.length) return groups;

  return [
    {
      label: "Eng mos natijalar",
      results: groups.map(({ results }) => results[0]),
    },
    ...groups
      .filter(({ results }) => results.length > 1)
      .map(({ label, results }) => ({ label, results: results.slice(1) })),
  ];
}

export function splitHighlight(
  text: string,
  tokens: string[],
): { text: string; match: boolean }[] {
  if (tokens.length === 0 || text.length === 0) {
    return [{ text, match: false }];
  }
  const { text: normalized, offsets } = normalizedText(text);
  const terms = tokens.flatMap((token) => [token, baseWord(token)]);
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  for (const match of normalized.matchAll(wordPattern)) {
    const term = terms.find((term) => match[0].startsWith(term));
    if (!term) continue;
    const start = offsets[match.index];
    const end = offsets[match.index + term.length];
    if (start > cursor)
      parts.push({ text: text.slice(cursor, start), match: false });
    parts.push({ text: text.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < text.length)
    parts.push({ text: text.slice(cursor), match: false });
  return parts;
}
