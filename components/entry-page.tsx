import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { GuideFreshness, ReportOutdated } from "./freshness";
import { Mdx } from "./mdx";
import { PageHeader } from "./page-header";
import { TestNotice } from "./test-notice";
import type { ContentEntry, CountryFrontmatter, SourceLink } from "@/lib/content";
import { getCountrySections } from "@/lib/content";
import { btnSecondary, chip, wrap } from "@/lib/styles";

/** Detail page for a university or scholarship, linked back to its country guide. */
export function EntryPage({
  breadcrumbs,
  eyebrow,
  title,
  description,
  lastReviewed,
  sources,
  officialWebsite,
  mdxSource,
  country,
  countryNote,
  test,
}: {
  breadcrumbs: Crumb[];
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  lastReviewed?: string;
  sources?: SourceLink[];
  officialWebsite: string;
  mdxSource: string;
  country: ContentEntry<CountryFrontmatter> | null;
  countryNote: string;
  test?: boolean;
}) {
  const sections = country ? getCountrySections(country.slug) : [];

  return (
    <div lang={test ? "en" : "uz"} className={`${wrap} py-10 lg:py-14`}>
      <Breadcrumbs items={breadcrumbs} className="mb-8" />
      <article className="max-w-2xl">
        {test ? <TestNotice className="mb-8" /> : null}
        <PageHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          meta={
            <div className="flex flex-col items-start gap-5">
              <a
                lang="uz"
                href={officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className={btnSecondary}
              >
                Rasmiy sayt
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(yangi oynada oçiladi)</span>
              </a>
              <GuideFreshness lastReviewed={lastReviewed} sources={sources} />
            </div>
          }
        />
        <Mdx source={mdxSource} />

        {country ? (
          <aside
            lang="uz"
            aria-labelledby="country-guide-links"
            className="mt-14 rounded-xl border border-line bg-wash p-5"
          >
            <h2 id="country-guide-links" className="font-medium text-ink">
              <Link
                href={`/countries/${country.slug}`}
                className="hover:text-accent hover:underline hover:underline-offset-3"
              >
                {country.frontmatter.name} qöllanmasi
              </Link>
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">{countryNote}</p>
            {sections.length > 0 ? (
              <ul lang={country.frontmatter.test ? "en" : "uz"} className="mt-4 flex flex-wrap gap-2">
                {sections.map((section) => (
                  <li key={section.slug}>
                    <Link
                      href={`/countries/${country.slug}/${section.slug}`}
                      className={chip}
                    >
                      {section.frontmatter.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </aside>
        ) : null}

        <ReportOutdated pageTitle={title} />
      </article>
    </div>
  );
}
