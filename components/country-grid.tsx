import Link from "next/link";
import { CountryFlag } from "./country-flag";
import { LastReviewed } from "./freshness";
import {
  getCountrySections,
  getScholarshipsForCountry,
  getUniversitiesForCountry,
  type ContentEntry,
  type CountryFrontmatter,
} from "@/lib/content";
import { cardLink } from "@/lib/styles";

export function CountryGrid({
  countries,
}: {
  countries: ContentEntry<CountryFrontmatter>[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {countries.map((country) => {
        const { name, flag, summary, lastReviewed, test } = country.frontmatter;
        const sections = getCountrySections(country.slug).length + 1;
        const universities = getUniversitiesForCountry(country.slug).length;
        const scholarships = getScholarshipsForCountry(country.slug).length;
        return (
          <li key={country.slug}>
            <Link
              href={`/countries/${country.slug}`}
              className={`${cardLink} flex h-full flex-col p-6 ${test ? "border-dashed" : ""}`}
            >
              <span className="flex items-center gap-3">
                <CountryFlag flag={flag} name={name} size={28} />
                <span className="text-2xl font-medium tracking-tight text-ink group-hover:text-accent">
                  {name}
                </span>
              </span>
              <span
                lang={test ? "en" : "uz"}
                className="mt-4 block text-base leading-relaxed text-ink-2"
              >
                {summary}
              </span>
              <span className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-sm text-ink-3">
                <span>{sections} bölim</span>
                {universities > 0 ? (
                  <span>{universities} universitet</span>
                ) : null}
                {scholarships > 0 ? (
                  <span>{scholarships} stipendiya qöllanmasi</span>
                ) : null}
                <LastReviewed date={lastReviewed} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
