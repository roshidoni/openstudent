import {
  getAllCountries,
  getAllScholarships,
  getCountrySections,
  getPage,
} from "./content";
import { getPageHeadings } from "./headings";
import type { SearchDoc } from "./search";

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

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const country of getAllCountries()) {
    docs.push({
      title: `${country.frontmatter.name} qöllanmasi`,
      titleLang: "uz",
      description: country.frontmatter.summary,
      url: `/countries/${country.slug}`,
      type: "Country guide",
      lang: country.frontmatter.test ? "en" : "uz",
      group: country.frontmatter.name,
      keywords: `${country.slug} ${country.frontmatter.title}`,
      body: mdxToPlainText(country.content).slice(0, BODY_LIMIT),
    });
    for (const section of getCountrySections(country.slug)) {
      const headings = getPageHeadings(section.content).map(({ text }) => text);
      docs.push({
        title: section.frontmatter.title.startsWith(
          `${country.frontmatter.name}:`,
        )
          ? section.frontmatter.title
          : `${country.frontmatter.name}: ${section.frontmatter.title}`,
        description: section.frontmatter.description,
        url: `/countries/${country.slug}/${section.slug}`,
        type: "Country guide",
        lang:
          country.frontmatter.test || section.frontmatter.test ? "en" : "uz",
        group: country.frontmatter.name,
        keywords: [country.slug, section.slug, section.frontmatter.navLabel, ...headings].join(" "),
        body: mdxToPlainText(section.content).slice(0, BODY_LIMIT),
      });
    }
  }

  const countryNames = new Map(
    getAllCountries().map((country) => [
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
      lang: scholarship.frontmatter.test ? "en" : "uz",
      group: countryName ?? "Stipendiyalar",
      body: mdxToPlainText(scholarship.content).slice(0, BODY_LIMIT),
    });
  }

  for (const slug of ["start", "toolkit"]) {
    const page = getPage(slug);
    if (!page) continue;
    docs.push({
      title: page.frontmatter.title,
      description: page.frontmatter.description,
      url: slug === "start" ? "/start" : `/start/${slug}`,
      type: "Page",
      lang: "uz",
      group: "Tayyorgarlik",
      body: mdxToPlainText(page.content).slice(0, BODY_LIMIT),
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
      body: mdxToPlainText(resources.content).slice(0, BODY_LIMIT),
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
      body: mdxToPlainText(about.content).slice(0, BODY_LIMIT),
    });
  }

  docs.push({
    title: "Open Student qöllanmalariga hissa qöşiş",
    description:
      "Qöllanmada xato topdingizmi? Bizga yozing yoki xorijda qanday öqişga kirganingizni aytib bering.",
    url: "/contribute",
    type: "Page",
    lang: "uz",
    group: "Sahifalar",
    body: "Eskirgan maʼlumotni bildiriş. Qöllanmani yaxşilaş. Tajribangizni aytib bering. Taklif yoki xabar yuboriş. GitHub. Elektron poçta.",
  });

  return docs;
}
