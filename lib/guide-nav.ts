import type { GuideNavItem } from "@/components/guide-nav";

export const countryHubIds = {
  contents: "guide-contents",
  universities: "country-universities",
  scholarships: "country-scholarships",
} as const;

/** Build guide nav: overview + ordered sections. */
export function buildCountryGuideNav(
  countrySlug: string,
  sections: { slug: string; frontmatter: { navLabel: string } }[],
): GuideNavItem[] {
  return [
    { label: "Umumiy maʼlumot", href: `/countries/${countrySlug}` },
    ...sections.map((section) => ({
      label: section.frontmatter.navLabel,
      href: `/countries/${countrySlug}/${section.slug}`,
    })),
  ];
}
