import {
  getAllCountries,
  getAllScholarships,
  getCountrySections,
  getPage,
} from "./content";
import { getHeadingSections } from "./headings";
import type { SearchDoc } from "./search";
import { siteConfig } from "./site";

/** Rough conversion of MDX to plain text for search matching. */
function mdxToPlainText(mdx: string): string {
  return mdx
    .replace(/<[^>]+>/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const BODY_LIMIT = 4000;

function searchableContent(source: string) {
  const topics = getHeadingSections(source).map(({ id, text, body }) => {
    const plainText = mdxToPlainText(body);
    const preview = plainText.length > 220
      ? plainText.slice(0, 220).replace(/\s+\S*$/, "") + "…"
      : plainText;
    return { id, text, preview };
  });
  return { topics, body: mdxToPlainText(source).slice(0, BODY_LIMIT) };
}

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  const countries = getAllCountries();

  for (const country of countries) {
    docs.push({
      title: `${country.frontmatter.name} qöllanmasi`,
      titleLang: "uz",
      description: country.frontmatter.summary,
      url: `/countries/${country.slug}`,
      type: "Country guide",
      lang: "uz",
      group: country.frontmatter.name,
      keywords: `${country.slug} ${country.frontmatter.title}`,
      ...searchableContent(country.content),
    });
    for (const section of getCountrySections(country.slug)) {
      docs.push({
        title: section.frontmatter.title.startsWith(
          `${country.frontmatter.name}:`,
        )
          ? section.frontmatter.title
          : `${country.frontmatter.name}: ${section.frontmatter.title}`,
        description: section.frontmatter.description,
        url: `/countries/${country.slug}/${section.slug}`,
        type: "Country guide",
        lang: "uz",
        group: country.frontmatter.name,
        keywords: [country.slug, section.slug, section.frontmatter.navLabel].join(" "),
        ...searchableContent(section.content),
      });
    }
  }

  const countryNames = new Map(
    countries.map((country) => [
      country.slug,
      country.frontmatter.name,
    ]),
  );

  for (const scholarship of getAllScholarships()) {
    const countryName = scholarship.frontmatter.country
      ? countryNames.get(scholarship.frontmatter.country)
      : undefined;
    docs.push({
      title: scholarship.frontmatter.name,
      description: scholarship.frontmatter.summary,
      url: `/scholarships/${scholarship.slug}`,
      type: "Scholarship",
      lang: "uz",
      group: countryName ?? "Stipendiyalar",
      ...searchableContent(scholarship.content),
    });
  }

  const page = getPage("start");
  if (page) {
    docs.push({
      title: page.frontmatter.title,
      description: page.frontmatter.description,
      url: "/start",
      type: "Page",
      lang: "uz",
      group: "Tayyorgarlik",
      ...searchableContent(page.content),
    });
  }

  const resources = getPage("resources");
  if (resources) {
    docs.push({
      title: resources.frontmatter.title,
      description: resources.frontmatter.description,
      url: "/resources",
      type: "Resource",
      lang: "uz",
      group: "Manbalar",
      ...searchableContent(resources.content),
    });
  }

  const about = getPage("about");
  if (about) {
    docs.push({
      title: about.frontmatter.title,
      description: about.frontmatter.description,
      url: "/about",
      type: "Page",
      lang: "uz",
      group: "Sahifalar",
      ...searchableContent(about.content),
    });
  }

  docs.push({
    title: `${siteConfig.name} qöllanmalariga hissa qöşiş`,
    description:
      "Qöllanmada xato topdingizmi? Bizga yozing yoki xorijda qanday öqişga kirganingizni aytib bering.",
    url: "/contribute",
    type: "Page",
    lang: "uz",
    group: "Sahifalar",
    body: [
      "Eskirgan maʼlumotni bildiriş. Qöllanmani yaxşilaş. Tajribangizni aytib bering. Taklif yoki xabar yuboriş.",
      siteConfig.repositoryUrl && "GitHub.",
      siteConfig.contactEmail && "Elektron poçta.",
    ].filter(Boolean).join(" "),
  });

  return docs;
}
