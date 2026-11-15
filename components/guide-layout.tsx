import { CaretDown } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { GuideNav, type GuideNavItem } from "./guide-nav";
import { GuidePager } from "./guide-pager";
import { GuideFreshness, ReportOutdated } from "./freshness";
import { Mdx } from "./mdx";
import { PageHeader } from "./page-header";
import { TestNotice } from "./test-notice";
import type { FlagSpec, SourceLink } from "@/lib/content";
import { getPageHeadings } from "@/lib/headings";
import { wrap } from "@/lib/styles";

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
  /** Chapter navigation rendered after the overview text. */
  contents?: ReactNode;
  /** Rendered after the MDX body, before the pager. */
  outro?: ReactNode;
  test?: boolean;
}) {
  const headings = getPageHeadings(mdxSource);

  return (
    <div lang={test ? "en" : "uz"} className={`${wrap} py-5 lg:py-14`}>
      <Breadcrumbs items={breadcrumbs} className="mb-4 lg:mb-8" />
      <div className="grid gap-5 lg:grid-cols-[13.75rem_minmax(0,1fr)] lg:gap-16">
        <aside className="min-w-0">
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

          {headings.length > 2 && !contents ? (
            <details className="group mb-5 rounded-xl border border-line lg:hidden">
              <summary lang="uz" className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                Şu sahifada
                <CaretDown
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className="text-ink-3 transition-transform duration-200 ease-out group-open:rotate-180"
                />
              </summary>
              <ul className="border-t border-line px-2 py-2">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className="block rounded-lg px-2 py-2 text-sm text-ink-2 hover:bg-hover hover:text-accent"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}

          {contents ? (
            <a href="#guide-contents" className="mb-4 inline-block text-sm text-accent underline underline-offset-3">
              Qöllanma bölimlariga öting
            </a>
          ) : null}
          <Mdx source={mdxSource} />
          {contents}
          {outro}

          <GuidePager items={navItems} currentHref={currentHref} contentLanguage={test ? "en" : "uz"} />
          <ReportOutdated pageTitle={title} />
        </article>
      </div>
    </div>
  );
}
