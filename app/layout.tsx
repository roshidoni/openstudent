import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getAllCountries, getAllUniversities } from "@/lib/content";
import { siteConfig, visiblePrimaryNav } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  twitter: { card: "summary_large_image" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    locale: "uz_UZ",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const navItems = visiblePrimaryNav(getAllUniversities().length > 0);
  const footerCountries = getAllCountries().map((country) => ({
    slug: country.slug,
    name: country.frontmatter.name,
    flag: country.frontmatter.flag,
  }));

  return (
    <html lang="uz" className={`${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <a
          lang="uz"
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
        >
          Asosiy matnga ötiş
        </a>
        <SiteHeader navItems={navItems} />
        <main id="main-content" lang="uz" className="flex-1">
          {children}
        </main>
        <SiteFooter navItems={navItems} countries={footerCountries} />
      </body>
    </html>
  );
}
