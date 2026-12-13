import { SectionLinks } from "./section-links";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LastReviewed, ReportOutdated } from "@/components/freshness";
import { Mdx } from "@/components/mdx";
import { PageHeader } from "@/components/page-header";
import { getPage } from "@/lib/content";
import { getPageHeadings } from "@/lib/headings";
import { wrap } from "@/lib/styles";

export function ContentPage({ slug }: { slug: string }) {
  const page = getPage(slug);
  if (!page) notFound();
  const headings = slug === "about" ? [] : getPageHeadings(page.content);
  const showReviewDetails = slug !== "about";
  return (
    <div className={`${wrap} py-8 lg:py-14`}>
      <Breadcrumbs
        items={[{ label: page.frontmatter.title }]}
        className="mb-6 lg:mb-8"
      />
      <div
        className={
          headings.length > 1
            ? "grid gap-6 lg:grid-cols-[13.75rem_minmax(0,1fr)] lg:gap-16"
            : undefined
        }
      >
        {headings.length > 1 ? (
          <aside className="min-w-0">
            <nav
              aria-label="Şu sahifada"
              className="hidden lg:sticky lg:top-8 lg:block"
            >
              <h2 className="mb-3 text-sm font-medium">Şu sahifada</h2>
              <SectionLinks headings={headings} />
            </nav>
            <details className="rounded-lg border border-line lg:hidden">
              <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-medium">
                Şu sahifada
              </summary>
              <nav aria-label="Şu sahifada" className="px-4 pb-3">
                <SectionLinks headings={headings} />
              </nav>
            </details>
          </aside>
        ) : null}
        <article className="min-w-0">
          <PageHeader
            title={page.frontmatter.title}
            description={page.frontmatter.description}
            meta={showReviewDetails && <LastReviewed date={page.frontmatter.lastReviewed} />}
          />
          <Mdx source={page.content} />
          {showReviewDetails && <ReportOutdated pageTitle={page.frontmatter.title} />}
        </article>
      </div>
    </div>
  );
}
