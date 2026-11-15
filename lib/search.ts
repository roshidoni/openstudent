export type SearchDocType =
  "Country guide" | "University" | "Scholarship" | "Resource" | "Page";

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
  /** Short chapter labels and alternate names a reader may search for. */
  keywords?: string;
};

export type RankedSearchDoc = {
  doc: SearchDoc;
  score: number;
};

export type SearchGroup = {
  label: string;
  results: RankedSearchDoc[];
};

const TYPE_WEIGHT: Record<SearchDocType, number> = {
  "Country guide": 5,
  University: 4,
  Scholarship: 3,
  Resource: 2,
  Page: 1,
};

const GROUP_FALLBACK_ORDER = [
  "Scholarships",
  "Universities",
  "Resources",
  "Pages",
];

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
  return normalizeSearch(query).split(/\s+/).filter(Boolean);
}

export function scoreDoc(doc: SearchDoc, tokens: string[]): number {
  const title = normalizeSearch(doc.title);
  const description = normalizeSearch(doc.description);
  const body = normalizeSearch(doc.body);
  const keywords = normalizeSearch(doc.keywords ?? "");

  let score = 0;
  for (const token of tokens) {
    if (title.includes(token)) score += 12;
    if (keywords.includes(token)) score += 9;
    if (description.includes(token)) score += 5;
    if (body.includes(token)) score += 2;
  }
  const allMatch = tokens.every(
    (token) =>
      title.includes(token) ||
      keywords.includes(token) ||
      description.includes(token) ||
      body.includes(token),
  );
  if (!allMatch) return 0;
  return score + TYPE_WEIGHT[doc.type];
}

export function excerpt(doc: SearchDoc, tokens: string[]): string {
  const body = doc.body;
  const { text: lower, offsets } = normalizedText(body);
  for (const token of tokens) {
    const index = lower.indexOf(token);
    if (index >= 0) {
      const start = Math.max(0, offsets[index] - 60);
      const end = Math.min(body.length, offsets[index] + 120);
      return `${start > 0 ? "…" : ""}${body.slice(start, end).trim()}${end < body.length ? "…" : ""}`;
    }
  }
  return doc.description;
}

export function rankResults(
  index: SearchDoc[],
  tokens: string[],
): RankedSearchDoc[] {
  const scored: RankedSearchDoc[] = [];
  for (const doc of index) {
    const score = scoreDoc(doc, tokens);
    if (score > 0) scored.push({ doc, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 20);
}

export function groupResults(ranked: RankedSearchDoc[]): SearchGroup[] {
  const buckets = new Map<string, RankedSearchDoc[]>();
  for (const item of ranked) {
    const list = buckets.get(item.doc.group) ?? [];
    list.push(item);
    buckets.set(item.doc.group, list);
  }

  for (const list of buckets.values()) {
    list.sort((a, b) => {
      const typeDelta = TYPE_WEIGHT[b.doc.type] - TYPE_WEIGHT[a.doc.type];
      if (typeDelta !== 0) return typeDelta;
      return b.score - a.score;
    });
  }

  const countryOrder: string[] = [];
  for (const item of ranked) {
    const label = item.doc.group;
    if (
      !GROUP_FALLBACK_ORDER.includes(label) &&
      !countryOrder.includes(label)
    ) {
      countryOrder.push(label);
    }
  }

  const labels = [
    ...countryOrder.filter((label) => buckets.has(label)),
    ...GROUP_FALLBACK_ORDER.filter((label) => buckets.has(label)),
  ];

  return labels.map((label) => ({
    label,
    results: buckets.get(label) ?? [],
  }));
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function splitHighlight(
  text: string,
  tokens: string[],
): { text: string; match: boolean }[] {
  if (tokens.length === 0 || text.length === 0) {
    return [{ text, match: false }];
  }
  const { text: normalized, offsets } = normalizedText(text);
  const pattern = new RegExp(
    tokens.map(normalizeSearch).map(escapeRegExp).join("|"),
    "gi",
  );
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  for (const match of normalized.matchAll(pattern)) {
    const start = offsets[match.index];
    const end = offsets[match.index + match[0].length];
    if (start > cursor)
      parts.push({ text: text.slice(cursor, start), match: false });
    parts.push({ text: text.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < text.length)
    parts.push({ text: text.slice(cursor), match: false });
  return parts;
}
