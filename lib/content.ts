import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import glossaryTerms from "@/content/glossary.json";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type SourceLink = {
  label: string;
  url: string;
};

export type BaseFrontmatter = {
  title: string;
  description: string;
  lastReviewed?: string; // "12 August 2026"
  sources?: SourceLink[];
  /** Made-up preview content. Shows a notice and is kept out of search engines. */
  test?: boolean;
};

/** Local flag artwork or equal-width stripes. */
export type FlagSpec = { image: string } | {
  colors: string[];
  direction?: "horizontal" | "vertical";
};

export type CountrySectionFrontmatter = BaseFrontmatter & {
  /** Order within the guide's section navigation. */
  order: number;
  /** Short label used in the guide navigation. */
  navLabel: string;
};

export type CountryFrontmatter = BaseFrontmatter & {
  /** Country display name, e.g. "Latvia". */
  name: string;
  /** One-line summary for cards and listings. */
  summary: string;
  flag?: FlagSpec;
};

export type UniversityFrontmatter = BaseFrontmatter & {
  name: string;
  country: string; // country slug, e.g. "latvia"
  city: string;
  officialWebsite: string;
  summary: string;
};

export type ScholarshipFrontmatter = BaseFrontmatter & {
  name: string;
  provider: string;
  country?: string; // country slug when country-specific
  officialWebsite: string;
  summary: string;
  order?: number;
};

export type ContentEntry<T> = {
  slug: string;
  frontmatter: T;
  content: string;
};

function readMdxFile<T>(filePath: string): { frontmatter: T; content: string } {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return { frontmatter: data as T, content };
}

function listMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const files: string[] = [];
  for (const file of fs.readdirSync(dir)) {
    if (file.endsWith(".mdx") || file.endsWith(".md")) files.push(file);
  }
  return files.sort();
}

function collectEntries<T>(
  slugs: string[],
  load: (slug: string) => ContentEntry<T> | null,
): ContentEntry<T>[] {
  const entries: ContentEntry<T>[] = [];
  for (const slug of slugs) {
    const entry = load(slug);
    if (entry) entries.push(entry);
  }
  return entries;
}

function isPublished(entry: ContentEntry<BaseFrontmatter>): boolean {
  return !entry.frontmatter.test && !entry.slug.startsWith("test-");
}

function hasPublishedCountry(countrySlug: string): boolean {
  const country = getCountry(countrySlug);
  return country !== null && isPublished(country);
}

// --- Countries ---

export function getCountrySlugs(): string[] {
  const dir = path.join(CONTENT_DIR, "countries");
  if (!fs.existsSync(dir)) return [];
  const slugs: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) slugs.push(entry.name);
  }
  return slugs.sort();
}

export function getCountry(slug: string): ContentEntry<CountryFrontmatter> | null {
  const filePath = path.join(CONTENT_DIR, "countries", slug, "index.mdx");
  if (!fs.existsSync(filePath)) return null;
  const { frontmatter, content } = readMdxFile<CountryFrontmatter>(filePath);
  return { slug, frontmatter, content };
}

/** Public listings exclude made-up previews; direct preview URLs remain available. */
export function getAllCountries(): ContentEntry<CountryFrontmatter>[] {
  return collectEntries(getCountrySlugs(), getCountry)
    .filter(isPublished)
    .sort((a, b) => a.frontmatter.name.localeCompare(b.frontmatter.name));
}

export function getCountrySectionSlugs(countrySlug: string): string[] {
  const slugs: string[] = [];
  for (const file of listMdxFiles(path.join(CONTENT_DIR, "countries", countrySlug))) {
    if (file !== "index.mdx") slugs.push(file.replace(/\.mdx?$/, ""));
  }
  return slugs;
}

export function getCountrySection(
  countrySlug: string,
  sectionSlug: string,
): ContentEntry<CountrySectionFrontmatter> | null {
  const filePath = path.join(CONTENT_DIR, "countries", countrySlug, `${sectionSlug}.mdx`);
  if (!fs.existsSync(filePath) || sectionSlug === "index") return null;
  const { frontmatter, content } = readMdxFile<CountrySectionFrontmatter>(filePath);
  return { slug: sectionSlug, frontmatter, content };
}

export function getCountrySections(
  countrySlug: string,
): ContentEntry<CountrySectionFrontmatter>[] {
  return collectEntries(getCountrySectionSlugs(countrySlug), (slug) =>
    getCountrySection(countrySlug, slug),
  ).filter((entry) => !hasPublishedCountry(countrySlug) || isPublished(entry))
    .sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

// --- Universities ---

export function getUniversitySlugs(): string[] {
  return listMdxFiles(path.join(CONTENT_DIR, "universities")).map((file) =>
    file.replace(/\.mdx?$/, ""),
  );
}

export function getUniversity(slug: string): ContentEntry<UniversityFrontmatter> | null {
  const filePath = path.join(CONTENT_DIR, "universities", `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const { frontmatter, content } = readMdxFile<UniversityFrontmatter>(filePath);
  return { slug, frontmatter, content };
}

export function getAllUniversities(): ContentEntry<UniversityFrontmatter>[] {
  return collectEntries(getUniversitySlugs(), getUniversity)
    .filter((entry) => isPublished(entry) && hasPublishedCountry(entry.frontmatter.country))
    .sort((a, b) => a.frontmatter.name.localeCompare(b.frontmatter.name));
}

export function getUniversitiesForCountry(
  countrySlug: string,
): ContentEntry<UniversityFrontmatter>[] {
  return getAllUniversities().filter(
    (university) => university.frontmatter.country === countrySlug,
  );
}

// --- Scholarships ---

export function getScholarshipSlugs(): string[] {
  return listMdxFiles(path.join(CONTENT_DIR, "scholarships")).map((file) =>
    file.replace(/\.mdx?$/, ""),
  );
}

export function getScholarship(slug: string): ContentEntry<ScholarshipFrontmatter> | null {
  const filePath = path.join(CONTENT_DIR, "scholarships", `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const { frontmatter, content } = readMdxFile<ScholarshipFrontmatter>(filePath);
  return { slug, frontmatter, content };
}

export function getAllScholarships(): ContentEntry<ScholarshipFrontmatter>[] {
  return collectEntries(getScholarshipSlugs(), getScholarship)
    .filter((entry) => isPublished(entry) && (
      !entry.frontmatter.country || hasPublishedCountry(entry.frontmatter.country)
    ))
    .sort((a, b) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99));
}

export function getScholarshipsForCountry(
  countrySlug: string,
): ContentEntry<ScholarshipFrontmatter>[] {
  return getAllScholarships().filter(
    (scholarship) => scholarship.frontmatter.country === countrySlug,
  );
}

// --- Directory grouping ---

export type CountryGroup<T> = {
  /** Country slug, or null for entries that apply to any country. */
  slug: string | null;
  name: string;
  country: ContentEntry<CountryFrontmatter> | null;
  entries: ContentEntry<T>[];
  fallbackSection?: ContentEntry<CountrySectionFrontmatter>;
};

/** Group entries by country in the same order as the country directory. */
export function groupByCountry<T extends { country?: string }>(
  entries: ContentEntry<T>[],
  otherLabel: string,
  fallbackSlug?: string,
): CountryGroup<T>[] {
  const groups: CountryGroup<T>[] = [];
  for (const country of getAllCountries()) {
    const matching = entries.filter(
      (entry) => entry.frontmatter.country === country.slug,
    );
    const section = matching.length === 0 && fallbackSlug
      ? getCountrySection(country.slug, fallbackSlug)
      : null;
    const fallbackSection = section && isPublished(section) ? section : undefined;
    if (matching.length === 0 && !fallbackSection) continue;
    groups.push({
      slug: country.slug,
      name: country.frontmatter.name,
      country,
      entries: matching,
      fallbackSection,
    });
  }
  const known = new Set(getCountrySlugs());
  const other = entries.filter(
    (entry) => !entry.frontmatter.country || !known.has(entry.frontmatter.country),
  );
  if (other.length > 0) {
    groups.push({ slug: null, name: otherLabel, country: null, entries: other });
  }
  return groups;
}

// --- Glossary ---

export type GlossaryTerm = {
  id: string;
  term: string;
  /** One or two plain sentences. Shown in the inline popover. */
  definition: string;
  /** Uzbek equivalent, when there is a common one. */
  uz?: string;
  /** Other spellings used in guides, matched case-insensitively. */
  aliases?: string[];
};

const getGlossaryLookup = cache((): Map<string, GlossaryTerm> => {
  const lookup = new Map<string, GlossaryTerm>();
  for (const term of glossaryTerms) {
    for (const key of [term.id, term.term, ...(term.aliases ?? [])]) {
      lookup.set(key.trim().toLowerCase(), term);
    }
  }
  return lookup;
});

/** Find a term by id, name, or alias. */
export function findGlossaryTerm(key: string): GlossaryTerm | undefined {
  return getGlossaryLookup().get(key.trim().toLowerCase());
}

// --- Standalone pages (resources, about) ---

export function getPage(slug: string): ContentEntry<BaseFrontmatter> | null {
  const filePath = path.join(CONTENT_DIR, "pages", `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const { frontmatter, content } = readMdxFile<BaseFrontmatter>(filePath);
  return { slug, frontmatter, content };
}
