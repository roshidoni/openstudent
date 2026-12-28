import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { GuideNav, type GuideNavItem } from "./guide-nav";
import { GuideMobileNav } from "./guide-mobile-nav";
import { GuidePager } from "./guide-pager";
import { GuideFreshness, ReportOutdated } from "./freshness";
import { Mdx } from "./mdx";
import { PageHeader } from "./page-header";
import { RecordCountryVisit } from "./recent-country";
import { TestNotice } from "./test-notice";
import type { FlagSpec, SourceLink } from "@/lib/content";
import { getPageHeadings } from "@/lib/headings";
import { textLink, wrap } from "@/lib/styles";

export function GuideLayout({
  title,
  description,
  breadcrumbs,
  lastReviewed,
  sources,
  navItems,
  countryName,
  flag,
  currentHref,
  mdxSource,
  jumpLinks,
  contents,
  outro,
  test,
}: {
  title: string;
  description?: string;
  breadcrumbs: Crumb[];
  lastReviewed?: string;
  sources?: SourceLink[];
  navItems: GuideNavItem[];
  countryName: string;
  flag?: FlagSpec;
  currentHref: string;
  mdxSource: string;
  jumpLinks?: { id: string; label: string }[];
  /** Chapter navigation rendered after the overview text. */
  contents?: ReactNode;
  /** Rendered after the MDX body, before the pager. */
  outro?: ReactNode;
  test?: boolean;
}) {
  const headings = getPageHeadings(mdxSource);

  return (
    <div lang={test ? "en" : "uz"} className={`guide-page ${wrap} py-5 lg:py-14`}>
      <RecordCountryVisit guidePath={currentHref} />
      <Breadcrumbs
        items={breadcrumbs}
        mobileParentOnly
        className="guide-breadcrumbs mb-4 lg:mb-8"
      />
      <div className="guide-reading-layout lg:grid lg:grid-cols-[13.75rem_minmax(0,1fr)] lg:gap-16">
        <GuideMobileNav
          key={currentHref}
          items={navItems}
          countryName={countryName}
          flag={flag}
          currentHref={currentHref}
          headings={headings}
          contentLanguage={test ? "en" : "uz"}
        />
        <aside className="hidden min-w-0 lg:block">
          <GuideNav
            items={navItems}
            countryName={countryName}
            flag={flag}
            currentHref={currentHref}
            headings={headings}
            contentLanguage={test ? "en" : "uz"}
          />
        </aside>

        <article className="min-w-0">
          {test ? <TestNotice className="mb-8" /> : null}
          <PageHeader
            compact
            title={title}
            description={description}
            meta={
              <GuideFreshness lastReviewed={lastReviewed} sources={sources} />
            }
          />

          {jumpLinks?.length ? (
            <nav lang="uz" aria-label="Qöllanma mundarijasi" className="mb-4">
              <ul className="flex flex-wrap gap-x-5">
                {jumpLinks.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <Mdx source={mdxSource} />
          {contents}
          {outro}

          <GuidePager
            items={navItems}
            currentHref={currentHref}
            contentLanguage={test ? "en" : "uz"}
          />
          <ReportOutdated pageTitle={title} />
        </article>
      </div>
    </div>
  );
}
