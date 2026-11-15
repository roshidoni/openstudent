import { notFound } from "next/navigation";
import { LastReviewed, ReportOutdated } from "@/components/freshness";
import { Mdx } from "@/components/mdx";
import { getPage } from "@/lib/content";
import { wrap } from "@/lib/styles";

export function ContentPage({ slug }: { slug: string }) {
  const page = getPage(slug);
  if (!page) notFound();

  return (
    <div className={`${wrap} py-12 lg:py-16`}>
      <div className="max-w-2xl">
        <header className="mb-12">
          <h1 className="text-3xl font-medium tracking-tight text-balance text-ink sm:text-4xl sm:leading-[1.15]">
            {page.frontmatter.title}
          </h1>
          {page.frontmatter.lastReviewed ? (
            <div className="mt-6">
              <LastReviewed date={page.frontmatter.lastReviewed} />
            </div>
          ) : null}
        </header>
        <Mdx source={page.content} />
        <ReportOutdated pageTitle={page.frontmatter.title} />
      </div>
    </div>
  );
}
