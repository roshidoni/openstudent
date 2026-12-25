import { notFound } from "next/navigation";
import { getAllCountries, getCountrySections, getPage } from "@/lib/content";
import { getPageHeadings } from "@/lib/headings";

type NextStep = {
  heading: string;
  section: string;
  title: string;
};

type CountryStep = Partial<NextStep> & { topic?: string };

// New countries use the default heading and guide until a specific topic is available.
const nextSteps: Record<string, NextStep & { countries: Partial<Record<string, CountryStep>> }> = {
  "universitetni-tanladim": {
    heading: "Universitetga ariza uçun hujjatlarni tekşiring.",
    section: "documents", title: "Ariza uçun hujjatlar",
    countries: {
      latvia: { topic: "Universitetga topşiriş uçun hujjatlar" },
      malaysia: { topic: "Universitetga yuboriladigan hujjatlar" },
      poland: { topic: "Universitet uçun" },
    },
  },
  "arizamni-yubordim": {
    heading: "Arizangizni kuzating.",
    section: "admissions", title: "Ariza va qabul xati",
    countries: {
      latvia: {
        section: "documents", topic: "Diplomni tan oldiriş", title: "Hujjatlarni tekşiriş muddati",
      },
      malaysia: {
        heading: "Ariza tasdiğini tekşiring.",
        topic: "Arizani yuborgaç", title: "Arizani yuborgandan söng",
      },
      poland: {
        heading: "Imtihon kerakligini va natijalar qaçon çiqişini tekşiring.",
        topic: "Arizani yuborgaç", title: "Imtihon va qabul natijalari",
      },
    },
  },
  "qabul-xatini-oldim": {
    heading: "Viza tartibini tekşiring.",
    section: "visa", title: "Viza qöllanmasi",
    countries: {
      latvia: {
        heading: "Avval vizaga yoki yaşaş ruxsatnomasiga ariza berişingizni aniqlang.",
        title: "Toşkentdan ariza topşiriş",
      },
      malaysia: {
        topic: "Qabul xatidan safargaça", title: "Vizaga ariza beriş",
      },
      poland: {
        heading: "Qabul xatini tekşiring.",
        topic: "Qabul xatini olgaç", title: "Viza uçun hujjatlar",
      },
    },
  },
  "vizani-oldim": {
    heading: "Safaringizni rejalaştiring.",
    section: "living", title: "Birinçi haftaga tayyorgarlik",
    countries: {
      latvia: {
        heading: "Yölingizni rejalaştiring.",
        topic: "Kundalik hayot uçun ilovalar", title: "Latviyada transport va çiptalar",
      },
      malaysia: {
        heading: "Aeroportdan qanday ketişingizni rejalaştiring.",
        topic: "Aeroportdan universitetga", title: "Aeroportdan kampusga boriş",
      },
      poland: {
        heading: "Yotoqxona kalitini qaçon olişingizni aniqlang.",
        topic: "Birinçi haftaga tayyorgarlik", title: "Polşadagi birinçi hafta",
      },
    },
  },
};

export function getStartContent() {
  const page = getPage("start");
  if (!page) notFound();

  const stages = getPageHeadings(page.content).map(({ id, text }) => ({
    id,
    label: text,
  }));
  const countries = getAllCountries().map(({ slug, frontmatter }) => {
    const sections = getCountrySections(slug);
    const guides = Object.fromEntries(stages.map(({ id }) => {
      const { countries: overrides, ...defaults } = nextSteps[id];
      const step = { ...defaults, ...overrides[slug] };
      const section = sections.find((entry) => entry.slug === step.section);
      const base = `/countries/${slug}`;
      const topic = section && step.topic && getPageHeadings(section.content).find((item) => item.text === step.topic);
      return [id, {
        href: section ? `${base}/${section.slug}${topic ? "#" + topic.id : ""}` : base,
        title: section ? step.title : `${frontmatter.name} qöllanmasi`,
        heading: step.heading,
      }];
    }));
    return { slug, name: frontmatter.name, flag: frontmatter.flag, guides };
  });

  return { title: page.frontmatter.title, stages, countries };
}

export type StartContent = ReturnType<typeof getStartContent>;
