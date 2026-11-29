"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeFooter } from "@/components/home-footer";
import { CountryFlag } from "@/components/country-flag";
import { Wordmark } from "@/components/wordmark";
import type { FlagSpec } from "@/lib/content";
import { footerNav, siteConfig, type NavItem } from "@/lib/site";
import { wrap } from "@/lib/styles";

export type FooterCountry = {
  slug: string;
  name: string;
  flag?: FlagSpec;
};

const linkClass =
  "inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-ink-2 transition-colors duration-200 ease-out hover:text-accent";

export function SiteFooter({
  navItems,
  countries,
}: {
  navItems: NavItem[];
  countries: FooterCountry[];
}) {
  const pathname = usePathname();
  if (pathname === "/") {
    return <HomeFooter navItems={navItems} countries={countries} />;
  }

  return (
    <footer lang="uz" className="mt-auto border-t border-line bg-canvas">
      <div
        className={`${wrap} grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]`}
      >
        <div className="sm:col-span-2 lg:col-span-1 lg:max-w-sm">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-sm">
            <Wordmark />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-ink-2">
            Xorijda mustaqil öqiş uçun bepul qöllanmalar va rasmiy manbalar.
          </p>
        </div>

        <nav aria-label="Davlatlar">
          <p className="mb-3 text-sm font-medium text-ink">Davlatlar</p>
          <ul>
            {countries.map((country) => (
              <li key={country.slug}>
                <Link href={`/countries/${country.slug}`} className={linkClass}>
                  <CountryFlag
                    flag={country.flag}
                    name={country.name}
                    size={14}
                  />
                  {country.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Sayt bölimlari">
          <p className="mb-3 text-sm font-medium text-ink">Qöllanmalar</p>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link lang="uz" href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Loyiha">
          <p className="mb-3 text-sm font-medium text-ink">Loyiha</p>
          <ul>
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link lang="uz" href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className={`${wrap} py-4`}>
          <p className="text-[13px] leading-relaxed text-ink-3">
            Ariza topşirişdan oldin talablarni rasmiy manbadan tekşiring. ©{" "}
            {new Date().getFullYear()} {siteConfig.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
