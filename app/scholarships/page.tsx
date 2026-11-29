import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Directory } from "@/components/directory";
import { ReportOutdated } from "@/components/freshness";
import { getAllScholarships, groupByCountry } from "@/lib/content";
import { textLink, wrap } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Stipendiyalar",
  description:
    "Davlat stipendiyalari, universitet çegirmalari va almaşinuv grantlari.",
  alternates: { canonical: "/scholarships" },
};

export default function ScholarshipsPage() {
  const groups = groupByCountry(getAllScholarships(), "Turli davlatlar", "scholarships");

  return (
    <div className={`${wrap} py-10 lg:py-14`}>
      <Breadcrumbs items={[{ label: "Stipendiyalar" }]} className="mb-8" />
      <div className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight text-ink sm:text-4xl sm:leading-[1.15]">
          Stipendiyalar
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
          Har bir stipendiya sahifasida kim topşira olişi, stipendiya nimalarni
          qoplaşi va ariza muddati yozilgan. Universitet çegirmalari haqidagi
          qöllanmadan dasturingiz uçun qanday yordam söraş mumkinligini bilib
          olasiz.
        </p>
      </div>

      {groups.length === 0 ? (
        <p className="mt-12 max-w-2xl text-[17px] leading-relaxed text-ink-2">
          <Link href="/countries" className={textLink}>Davlat qöllanmalaridagi stipendiya manbalarini oçing.</Link>
        </p>
      ) : (
        <Directory
          groups={groups.map((group) => ({
            id: group.slug ? `country-${group.slug}` : "any-country",
            name: group.name,
            flag: group.country?.frontmatter.flag,
            guideHref: group.slug
              ? `/countries/${group.slug}${group.fallbackSection ? "/scholarships" : ""}`
              : undefined,
            guideLabel: group.fallbackSection ? "Stipendiya qöllanmasini öqing" : undefined,
            emptyMessage: group.fallbackSection
              ? "Stipendiya şartlari va ariza muddatlari davlat qöllanmasida berilgan."
              : undefined,
            items: group.entries.map((scholarship) => ({
              id: scholarship.slug,
              href: `/scholarships/${scholarship.slug}`,
              title: scholarship.frontmatter.name,
              meta: scholarship.frontmatter.provider,
              summary: scholarship.frontmatter.summary,
              lastReviewed: scholarship.frontmatter.lastReviewed,
              test: scholarship.frontmatter.test,
            })),
          }))}
        />
      )}

      <div className="max-w-2xl">
        <ReportOutdated pageTitle="Stipendiyalar" />
      </div>
    </div>
  );
}
