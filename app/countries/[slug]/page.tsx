import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountryDirectory, GuideContents } from "@/components/country-hub";
import { CountryFlag } from "@/components/country-flag";
import { GuideLayout } from "@/components/guide-layout";
import {
  getCountry,
  getCountrySections,
  getCountrySlugs,
  getScholarshipsForCountry,
  getUniversitiesForCountry,
} from "@/lib/content";
import { buildCountryGuideNav, countryHubIds } from "@/lib/guide-nav";
import { testRobots } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCountrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/countries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};
  return {
    title: country.frontmatter.title,
    description: country.frontmatter.description,
    alternates: { canonical: `/countries/${slug}` },
    robots: country.frontmatter.test ? testRobots : undefined,
    openGraph: {
      title: country.frontmatter.title,
      description: country.frontmatter.description,
      url: `/countries/${slug}`,
    },
  };
}

export default async function CountryOverviewPage({
  params,
}: PageProps<"/countries/[slug]">) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  const { name, flag } = country.frontmatter;
  const sections = getCountrySections(slug);
  const navItems = buildCountryGuideNav(slug, sections);
  const jumpLinks: { id: string; label: string }[] = [
    { id: countryHubIds.universities, label: "Universitetlar" },
    { id: countryHubIds.scholarships, label: "Stipendiyalar" },
  ];
  if (sections.length > 0) {
    jumpLinks.unshift({ id: countryHubIds.contents, label: "Qöllanma bölimlari" });
  }

  return (
    <GuideLayout
      breadcrumbs={[
        { label: "Davlatlar", href: "/countries" },
        { label: name, leading: <CountryFlag flag={flag} name={name} size={16} /> },
      ]}
      title={country.frontmatter.title}
      description={country.frontmatter.description}
      lastReviewed={country.frontmatter.lastReviewed}
      sources={country.frontmatter.sources}
      navItems={navItems}
      countryName={name}
      flag={flag}
      currentHref={`/countries/${slug}`}
      mdxSource={country.content}
      test={country.frontmatter.test}
      jumpLinks={jumpLinks}
      contents={<GuideContents countrySlug={slug} sections={sections} />}
      outro={
        <CountryDirectory
          countrySlug={slug}
          countryName={name}
          sections={sections}
          universities={getUniversitiesForCountry(slug)}
          scholarships={getScholarshipsForCountry(slug)}
        />
      }
    />
  );
}
