export const siteConfig = {
  name: "OpenStudent",
  tagline: "Xorijda öqişga özingiz ariza bering.",
  description:
    "Xorijda öqiş uçun qabul talablari, kerakli hujjatlar, viza va xarajatlar haqida özbekça qöllanmalar.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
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

export const primaryNav: NavItem[] = [
  { label: "Davlatlar", href: "/countries" },
  { label: "Stipendiyalar", href: "/scholarships" },
  { label: "Rasmiy manbalar", href: "/resources" },
];

const contributeLink = { label: "Hissa qöşiş", href: "/contribute" };
export const startLink = { label: "Qayerdan boşlayman?", href: "/start" };
export const aboutLink = { label: `${siteConfig.name} haqida`, href: "/about" };

export const headerNav = {
  desktop: [...primaryNav, contributeLink],
  mobilePrimary: primaryNav,
  mobileSecondary: [contributeLink, startLink, aboutLink],
};

export const footerNav = {
  sections: [...primaryNav, startLink],
  project: [
    { label: "Loyiha haqida", href: "/about" },
    contributeLink,
    { label: "Boğlaniş", href: "/about#contact" },
    { label: "Maʼlumotlarni qanday tekşiramiz?", href: "/about#sources-and-methodology" },
  ],
} as const;
