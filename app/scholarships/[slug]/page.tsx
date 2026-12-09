import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { CountryFlag } from "@/components/country-flag";
import { EntryPage } from "@/components/entry-page";
import { getCountry, getScholarship, getScholarshipSlugs } from "@/lib/content";
import { testRobots } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getScholarshipSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/scholarships/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const scholarship = getScholarship(slug);
  if (!scholarship) return {};
  return {
    title: scholarship.frontmatter.title,
    description: scholarship.frontmatter.description,
    alternates: { canonical: `/scholarships/${slug}` },
    robots: scholarship.frontmatter.test ? testRobots : undefined,
    openGraph: {
      images: (await parent).openGraph?.images,
      title: scholarship.frontmatter.title,
      description: scholarship.frontmatter.description,
      url: `/scholarships/${slug}`,
    },
  };
}

export default async function ScholarshipPage({
  params,
}: PageProps<"/scholarships/[slug]">) {
  const { slug } = await params;
  const scholarship = getScholarship(slug);
  if (!scholarship) notFound();

  const country = scholarship.frontmatter.country
    ? getCountry(scholarship.frontmatter.country)
    : null;

  return (
    <EntryPage
      breadcrumbs={[
        { label: "Stipendiyalar", href: "/scholarships" },
        { label: scholarship.frontmatter.name, lang: scholarship.frontmatter.test ? "en" : "uz" },
      ]}
      eyebrow={
        <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
          {country ? (
            <>
              <CountryFlag
                flag={country.frontmatter.flag}
                name={country.frontmatter.name}
                size={16}
              />
              {country.frontmatter.name}
            </>
          ) : (
            "Turli davlatlar"
          )}
          <span aria-hidden="true" className="text-ink-4">
            /
          </span>
          {scholarship.frontmatter.provider}
        </span>
      }
      title={scholarship.frontmatter.name}
      description={scholarship.frontmatter.summary}
      lastReviewed={scholarship.frontmatter.lastReviewed}
      sources={scholarship.frontmatter.sources}
      officialWebsite={scholarship.frontmatter.officialWebsite}
      mdxSource={scholarship.content}
      country={country}
      countryNote="Öqişga va vizaga topşiriş uçun qanday hujjatlar kerakligini davlat qöllanmasidan bilib oling."
      test={scholarship.frontmatter.test || country?.frontmatter.test}
    />
  );
}
