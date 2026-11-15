import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CountryGrid } from "@/components/country-grid";
import { getAllCountries } from "@/lib/content";
import { textLink, wrap } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Davlatlar",
  description:
    "Davlatlar böyiça qabul, viza, xarajatlar va stipendiya qöllanmalari.",
  alternates: { canonical: "/countries" },
};

export default function CountriesPage() {
  const countries = getAllCountries();

  return (
    <div className={`${wrap} py-10 pb-24 lg:py-14 lg:pb-32`}>
      <Breadcrumbs items={[{ label: "Davlatlar" }]} className="mb-8" />
      <div className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight text-ink sm:text-4xl sm:leading-[1.15]">
          Davlatlar
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
          Davlatni tanlang. Qöllanmada qabul, hujjatlar, viza, xarajatlar va rasmiy manbalarni topasiz.
        </p>
      </div>

      <div className="mt-10">
        <CountryGrid countries={countries} />
      </div>

      <p className="mt-10 max-w-xl text-[17px] leading-relaxed text-ink-2">
        Qaysi davlatdan boşlaşni bilmasangiz, <Link href="/start/compare" className={textLink}>Latviya va Polşani soliştiring
        </Link>
        .
      </p>
    </div>
  );
}
