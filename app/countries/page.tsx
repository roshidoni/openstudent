import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CountryGrid } from "@/components/country-grid";
import { getAllCountries } from "@/lib/content";
import { wrap } from "@/lib/styles";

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
          Qayerda öqimoqçisiz? Qiziqqan davlatingizni tanlab, qabul talablari,
          xarajatlar va talaba vizasi haqida öqing.
        </p>
      </div>

      <div className="mt-10">
        <CountryGrid countries={countries} />
      </div>
    </div>
  );
}
