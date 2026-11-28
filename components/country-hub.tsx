import { ArrowRight, GraduationCap, Money } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import type {
  ContentEntry,
  CountrySectionFrontmatter,
  ScholarshipFrontmatter,
  UniversityFrontmatter,
} from "@/lib/content";
import { countryHubIds } from "@/lib/guide-nav";
import { cardLink, textLink } from "@/lib/styles";

export function GuideContents({
  countrySlug,
  sections,
}: {
  countrySlug: string;
  sections: ContentEntry<CountrySectionFrontmatter>[];
}) {
  if (sections.length === 0) return null;
  return (
    <section aria-labelledby={countryHubIds.contents} className="my-10">
      <h2 lang="uz" id={countryHubIds.contents} tabIndex={-1} className="text-lg font-medium text-ink">
        Qöllanma bölimlari
      </h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {sections.map((section, index) => (
          <li key={section.slug}>
            <Link
              href={`/countries/${countrySlug}/${section.slug}`}
              className={`${cardLink} flex h-full gap-3.5 p-4`}
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-wash text-xs font-medium text-ink-2 transition-colors duration-200 ease-out group-hover:bg-accent-soft group-hover:text-accent"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-medium text-ink group-hover:text-accent">
                  {section.frontmatter.navLabel}
                </span>
                <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-3">
                  {section.frontmatter.description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

function HubSection({
  id,
  title,
  icon,
  allHref,
  allLabel,
  children,
}: {
  id: string;
  title: string;
  icon: ReactNode;
  allHref: string;
  allLabel: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id={id} tabIndex={-1} className="flex items-center gap-2 text-xl font-medium tracking-tight text-ink">
          {icon}
          {title}
        </h2>
        <Link
          href={allHref}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline hover:underline-offset-3"
        >
          {allLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function HubRow({
  href,
  title,
  meta,
  summary,
  test,
}: {
  href: string;
  title: string;
  meta: string;
  summary: string;
  test?: boolean;
}) {
  return (
    <li lang={test ? "en" : "uz"}>
      <Link href={href} className={`${cardLink} p-4`}>
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="font-medium text-ink group-hover:text-accent">{title}</span>
          <span className="text-sm text-ink-3">{meta}</span>
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-2">
          {summary}
        </span>
      </Link>
    </li>
  );
}

function EmptyHubNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-line-strong px-4 py-4 text-sm leading-relaxed text-ink-2">
      {children}
    </p>
  );
}

const iconProps = { size: 20, weight: "regular" as const, "aria-hidden": true, className: "text-ink-3" };

export function CountryDirectory({
  countrySlug,
  countryName,
  sections,
  universities,
  scholarships,
}: {
  countrySlug: string;
  countryName: string;
  sections: ContentEntry<CountrySectionFrontmatter>[];
  universities: ContentEntry<UniversityFrontmatter>[];
  scholarships: ContentEntry<ScholarshipFrontmatter>[];
}) {
  return (
    <div lang="uz" className="mt-4 border-t border-line pt-2">
      <HubSection
        id={countryHubIds.universities}
        title={`${countryName} universitetlari`}
        icon={<GraduationCap {...iconProps} />}
        allHref="/universities"
        allLabel="Barça universitetlar"
      >
        {universities.length > 0 ? (
          <ul className="space-y-3">
            {universities.map((university) => (
              <HubRow
                key={university.slug}
                href={`/universities/${university.slug}`}
                title={university.frontmatter.name}
                meta={university.frontmatter.city}
                summary={university.frontmatter.summary}
                test={university.frontmatter.test}
              />
            ))}
          </ul>
        ) : sections.some(({ slug }) => slug === "admissions") ? (
          <EmptyHubNote>
            <Link href={`/countries/${countrySlug}/admissions`} className={textLink}>Qabul tartibi va rasmiy dastur manbalarini oçing.</Link>
          </EmptyHubNote>
        ) : null}
      </HubSection>

      <HubSection
        id={countryHubIds.scholarships}
        title={`${countryName} stipendiyalari`}
        icon={<Money {...iconProps} />}
        allHref="/scholarships"
        allLabel="Barça stipendiyalar"
      >
        {scholarships.length > 0 ? (
          <ul className="space-y-3">
            {scholarships.map((scholarship) => (
              <HubRow
                key={scholarship.slug}
                href={`/scholarships/${scholarship.slug}`}
                title={scholarship.frontmatter.name}
                meta={scholarship.frontmatter.provider}
                summary={scholarship.frontmatter.summary}
                test={scholarship.frontmatter.test}
              />
            ))}
          </ul>
        ) : sections.some(({ slug }) => slug === "scholarships") ? (
          <EmptyHubNote>
            <Link href={`/countries/${countrySlug}/scholarships`} className={textLink}>Stipendiya va kontrakt çegirmalari qöllanmasini oçing.</Link>
          </EmptyHubNote>
        ) : null}
      </HubSection>
    </div>
  );
}
