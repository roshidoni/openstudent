export const siteConfig = {
  name: "Open Student",
  tagline: "Xorijda öqing. Arizani özingiz topşiring.",
  description:
    "Latviya, Polşa va Malayziyaga mustaqil ariza topşiriş uçun bepul özbekça qöllanmalar va rasmiy manbalar.",
  /** Override with NEXT_PUBLIC_SITE_URL in production. Local default is fine for development. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Optional. Do not invent a GitHub URL; set NEXT_PUBLIC_REPOSITORY_URL when a public repo exists. */
  repositoryUrl: process.env.NEXT_PUBLIC_REPOSITORY_URL || undefined,
  /** Optional contact inbox; the contribution form is always available. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
};

/** Keeps made-up `test: true` preview pages out of search engines. */
export const testRobots = { index: false, follow: false };

export type NavItem = {
  label: string;
  href: string;
};

export const countryDisplayNames: Record<string, string> = {
  latvia: "Latviya",
  poland: "Polşa",
  malaysia: "Malayziya",
};

export const primaryNav: NavItem[] = [
  { label: "Davlatlar", href: "/countries" },
  { label: "Universitetlar", href: "/universities" },
  { label: "Stipendiyalar", href: "/scholarships" },
  { label: "Manbalar", href: "/resources" },
];

/** Hide empty catalog sections from primary navigation. */
export function visiblePrimaryNav(hasUniversities: boolean): NavItem[] {
  if (hasUniversities) return primaryNav;
  return primaryNav.filter((item) => item.href !== "/universities");
}

export const footerNav = [
  { label: "Tayyorgarlikni boşlaş", href: "/start" },
  { label: "Loyiha haqida", href: "/about" },
  { label: "Hissa qöşiş", href: "/contribute" },
  { label: "Manbalar va uslub", href: "/about#sources-and-methodology" },
  { label: "Boğlaniş", href: "/about#contact" },
] as const;
