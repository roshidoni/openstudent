import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryFlag } from "@/components/country-flag";
import { EntryPage } from "@/components/entry-page";
import { getCountry, getUniversity, getUniversitySlugs } from "@/lib/content";
import { testRobots } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getUniversitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const university = getUniversity(slug);
  if (!university) return {};
  return {
    title: university.frontmatter.title,
    description: university.frontmatter.description,
    alternates: { canonical: `/universities/${slug}` },
    robots: university.frontmatter.test ? testRobots : undefined,
    openGraph: {
      title: university.frontmatter.title,
      description: university.frontmatter.description,
      url: `/universities/${slug}`,
    },
  };
}

export default async function UniversityPage({
  params,
}: PageProps<"/universities/[slug]">) {
  const { slug } = await params;
  const university = getUniversity(slug);
  if (!university) notFound();

  const country = getCountry(university.frontmatter.country);
  const countryName = country?.frontmatter.name;

  return (
    <EntryPage
      breadcrumbs={[
        { label: "Universitetlar", href: "/universities" },
        { label: university.frontmatter.name, lang: university.frontmatter.test ? "en" : "uz" },
      ]}
      eyebrow={
        <span className="inline-flex items-center gap-2">
          {country ? (
            <CountryFlag
              flag={country.frontmatter.flag}
              name={country.frontmatter.name}
              size={16}
            />
          ) : null}
          {countryName
            ? `${university.frontmatter.city}, ${countryName}`
            : university.frontmatter.city}
        </span>
      }
      title={university.frontmatter.name}
      description={university.frontmatter.summary}
      lastReviewed={university.frontmatter.lastReviewed}
      sources={university.frontmatter.sources}
      officialWebsite={university.frontmatter.officialWebsite}
      mdxSource={university.content}
      country={country}
      countryNote={`${countryName} qöllanmasidan viza, mablağ va turar joy tartibini öqing.`}
      test={university.frontmatter.test || country?.frontmatter.test}
    />
  );
}
