import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Directory } from "@/components/directory";
import { getAllUniversities, groupByCountry } from "@/lib/content";
import { textLink, wrap } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Universitetlar",
  description:
    "Universitetlar böyiça dastur, qabul şartlari, narxlar va ariza portallari.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  const groups = groupByCountry(getAllUniversities(), "Boşqa davlatlar", "admissions");

  return (
    <div className={`${wrap} py-10 pb-24 lg:py-14 lg:pb-32`}>
      <Breadcrumbs items={[{ label: "Universitetlar" }]} className="mb-8" />
      <div className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight text-ink sm:text-4xl sm:leading-[1.15]">
          Universitetlar
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
          Har bir sahifada bitta dastur misolida qabul tartibi va tölovlar tuşuntirilgan. Viza va turar joy haqida <Link href="/countries" className={textLink}>davlat qöllanmasidan öqing
          </Link>
          .
        </p>
      </div>

      {groups.length === 0 ? (
        <p className="mt-12 max-w-2xl text-[17px] leading-relaxed text-ink-2">
          Hozirça universitetlar uçun alohida qöllanmalar yöq. Latviyaga
          topşirmoqçi bölsangiz, avval{" "}
          <Link href="/countries/latvia" className={textLink}>
            Latviya qöllanmasini öqing
          </Link>
          : unda qabul, hujjatlar, viza, xarajatlar va stipendiyalar tuşuntirilgan.
          Tanlagan dasturingizning qabul talablari va muddatlarini universitetning
          rasmiy saytida tekşiring. Latviyada öqigan bölsangiz,{" "}
          <Link href="/contribute#contribution-form" className={textLink}>
            tajribangiz bilan bölişing
          </Link>
          .
        </p>
      ) : (
        <Directory
          groups={groups.map((group) => ({
            id: group.slug ? `country-${group.slug}` : "other-countries",
            name: group.name,
            flag: group.country?.frontmatter.flag,
            guideHref: group.slug
              ? `/countries/${group.slug}${group.fallbackSection ? "/admissions" : ""}`
              : undefined,
            guideLabel: group.fallbackSection ? "Qabul qöllanmasini öqing" : undefined,
            emptyMessage: group.fallbackSection
              ? "Hozirça bu davlatdagi universitetlar uçun alohida qöllanma yöq."
              : undefined,
            items: group.entries.map((university) => ({
              id: university.slug,
              href: `/universities/${university.slug}`,
              title: university.frontmatter.name,
              meta: university.frontmatter.city,
              summary: university.frontmatter.summary,
              lastReviewed: university.frontmatter.lastReviewed,
              test: university.frontmatter.test,
            })),
          }))}
        />
      )}
    </div>
  );
}
