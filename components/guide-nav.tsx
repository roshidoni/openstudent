import { HashIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { CountryFlag } from "./country-flag";
import type { FlagSpec } from "@/lib/content";
import type { PageHeading } from "@/lib/headings";

export type GuideNavItem = {
  label: string;
  href: string;
};

export function GuideNav({
  items,
  countryName,
  flag,
  currentHref,
  headings = [],
  contentLanguage,
}: {
  items: GuideNavItem[];
  countryName: string;
  flag?: FlagSpec;
  currentHref: string;
  /** Level-2 headings of the current page, listed under its nav item. */
  headings?: PageHeading[];
  contentLanguage: "en" | "uz";
}) {
  const current = items.find((item) => item.href === currentHref);
  const overviewHref = items[0]?.href ?? currentHref;
  const pageHeadings = headings.filter(
    (heading) => heading.text.toLowerCase() !== current?.label.toLowerCase(),
  );
  const showHeadings = pageHeadings.length > 1;

  return (
    <nav
      lang="uz"
      aria-label={`${countryName} qöllanmasi bölimlari`}
      className="lg:sticky lg:top-24 lg:-mx-2 lg:max-h-[calc(100dvh-7rem)] lg:overflow-x-hidden lg:overflow-y-auto lg:px-2 lg:pb-6"
    >
      <div className="hidden lg:block">
        <Link
          href={overviewHref}
          className="-mx-2 flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-200 ease-out hover:bg-hover"
        >
          <CountryFlag flag={flag} name={countryName} size={20} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-ink">
              {countryName}
            </span>
            <span className="block text-[13px] text-ink-3">
              Davlat qöllanmasi
            </span>
          </span>
        </Link>

        <ul className="mt-4 border-l border-line">
          {items.map((item) => {
            const active = item.href === currentHref;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  lang={item === items[0] ? "uz" : contentLanguage}
                  aria-current={active ? "page" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors duration-200 ease-out ${
                    active
                      ? "border-accent font-medium text-accent"
                      : "border-transparent text-ink-2 hover:border-accent/40 hover:text-accent"
                  }`}
                >
                  {item.label}
                </Link>
                {active && showHeadings ? (
                  <ul
                    aria-label="Şu sahifada"
                    className="mb-2 ml-4 mt-0.5 space-y-0.5"
                  >
                    {pageHeadings.map((heading) => (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          lang={contentLanguage}
                          className="flex items-start gap-2 py-1 pl-3 text-[13px] leading-snug text-ink-3 transition-colors duration-200 ease-out hover:text-accent"
                        >
                          <HashIcon size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                          <span>{heading.text}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
