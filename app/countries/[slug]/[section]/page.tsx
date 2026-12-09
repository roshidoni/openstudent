import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { CountryFlag } from "@/components/country-flag";
import { GuideLayout } from "@/components/guide-layout";
import {
  getCountry,
  getCountrySection,
  getCountrySections,
  getCountrySlugs,
} from "@/lib/content";
import { buildCountryGuideNav } from "@/lib/guide-nav";
import { testRobots } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { slug: string; section: string }[] = [];
  for (const slug of getCountrySlugs()) {
    for (const section of getCountrySections(slug)) {
      params.push({ slug, section: section.slug });
    }
  }
  return params;
}

export async function generateMetadata(
  { params }: PageProps<"/countries/[slug]/[section]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug, section: sectionSlug } = await params;
  const country = getCountry(slug);
  const section = getCountrySection(slug, sectionSlug);
  if (!country || !section) return {};
  return {
    title: `${section.frontmatter.title} · ${country.frontmatter.name}`,
    description: section.frontmatter.description,
    alternates: { canonical: `/countries/${slug}/${sectionSlug}` },
    robots:
      country.frontmatter.test || section.frontmatter.test ? testRobots : undefined,
    openGraph: {
      images: (await parent).openGraph?.images,
      title: section.frontmatter.title,
      description: section.frontmatter.description,
      url: `/countries/${slug}/${sectionSlug}`,
    },
  };
}

export default async function CountrySectionPage({
  params,
}: PageProps<"/countries/[slug]/[section]">) {
  const { slug, section: sectionSlug } = await params;
  const country = getCountry(slug);
  const section = getCountrySection(slug, sectionSlug);
  if (!country || !section) notFound();

  const { name, flag } = country.frontmatter;
  const sections = getCountrySections(slug);
  const navItems = buildCountryGuideNav(slug, sections);

  return (
    <GuideLayout
      breadcrumbs={[
        { label: "Davlatlar", href: "/countries" },
        {
          label: name,
          href: `/countries/${slug}`,
          leading: <CountryFlag flag={flag} name={name} size={16} />,
        },
        { label: section.frontmatter.navLabel, lang: country.frontmatter.test || section.frontmatter.test ? "en" : "uz" },
      ]}
      title={section.frontmatter.title}
      description={section.frontmatter.description}
      lastReviewed={section.frontmatter.lastReviewed}
      sources={section.frontmatter.sources}
      navItems={navItems}
      countryName={name}
      flag={flag}
      currentHref={`/countries/${slug}/${sectionSlug}`}
      mdxSource={section.content}
      test={country.frontmatter.test || section.frontmatter.test}
    />
  );
}
