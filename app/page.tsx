import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Buildings,
  Lightbulb,
  User,
} from "@phosphor-icons/react/ssr";
import { CountryFlag } from "@/components/country-flag";
import { getAllCountries, getCountrySections } from "@/lib/content";
import university from "@/public/images/home/university.jpg";
import housing from "@/public/images/home/housing.jpg";
import warsaw from "@/public/images/home/poland-warsaw.jpg";
import malaysia from "@/public/images/home/malaysia-entrance.jpg";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const photographs = [
  {
    image: university,
    alt: "Latviya universitetining ravoqli kiriş eşigi",
    caption: "Latviya universiteti, Riga",
  },
  {
    image: warsaw,
    alt: "Varşava universiteti kutubxonasining yaşil mis fasadi",
    caption: "Universitet kutubxonasi, Varşava",
  },
  {
    image: housing,
    alt: "Riga texnika universitetining Olaines köçasidagi talabalar turar joyi",
    caption: "Talabalar turar joyi, Riga",
  },
  {
    image: malaysia,
    alt: "Malaya universitetining Cyberjaya kampusiga kiriş joyi",
    caption: "Universiti Malaya, Cyberjaya",
  },
];

const sourceLabels = [
  {
    label: "Rasmiy maʼlumot",
    icon: Buildings,
    text: "Ariza muddatini universitet eʼlon qiladi. Qöllanmada sana yonidan rasmiy eʼlonga öta olasiz.",
  },
  {
    label: "Maslahat",
    icon: Lightbulb,
    text: "Muddatni ötkazib yubormaslik uçun qabul qaysi vaqt mintaqasi böyiça yopilişini tekşirişni maslahat beramiz.",
  },
  {
    label: "Talaba tajribasi",
    icon: User,
    text: "Talaba arizasini qaçon yuborgani va universitetdan javobni qança kutganini aytib beradi.",
  },
];

export default function HomePage() {
  const countries = getAllCountries().map((country) => ({
    ...country,
    sections: getCountrySections(country.slug),
  }));

  return (
    <div className="os-home">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-masthead">
          {photographs.map(({ image, alt, caption }, index) => (
            <figure className="home-masthead-photo" key={caption}>
              <div>
                <Image
                  src={image}
                  alt={alt}
                  sizes="(max-width: 700px) and (max-height: 480px) and (orientation: landscape) 30vw, (max-width: 700px) 50vw, 30vw"
                  preload={index < 2}
                />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="home-frame home-hero-layout">
          <div className="home-hero-note">
            <p>Xorijda öqimoqçi bölgan özbekistonliklar uçun.</p>
            <Link href="/about" className="home-text-link">
              Open Student haqida
            </Link>
          </div>
          <div className="home-hero-copy">
            <h1 id="home-title">
              <span className="home-title-line">
                <span>Xorijda öqing.</span>
              </span>
              <span className="home-title-line">
                <span>Arizani özingiz topşiring.</span>
              </span>
            </h1>
            <p className="home-hero-description">
              Dasturlarni soliştiriş, xarajatlarni hisoblaş va hujjat tayyorlaş
              uçun bepul özbekça qöllanmalar.
            </p>
            <div className="home-hero-actions">
              <Link href="#countries" className="home-button">
                Qöllanmani tanlang <span aria-hidden="true">↓</span>
              </Link>
              <nav className="home-destinations" aria-label="Davlat qöllanmalari">
                {countries.map(({ slug, frontmatter: { name, flag } }) => (
                  <Link
                    key={slug}
                    href={`/countries/${slug}`}
                    aria-label={`${name} qöllanmasi`}
                  >
                    <CountryFlag flag={flag} name={name} size={16} />
                    {name}
                  </Link>
                ))}
              </nav>
              <Link href="/start" className="home-text-link">
                Qayerdan boşlayman?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="countries"
        className="home-guide"
        aria-labelledby="home-guides"
      >
        <div className="home-frame home-guide-layout">
          <div className="home-guide-intro">
            <h2 id="home-guides" className="home-reveal">
              Davlat qöllanmalari
            </h2>
            <Link href="/resources" className="home-text-link">
              Universitetlar va qabul portallari
            </Link>
          </div>
          <div className="home-country-index">
            {countries.map((country, index) => (
              <details
                key={country.slug}
                name="home-country-guides"
                className="home-country home-reveal"
                open={index === 0}
              >
                <summary>
                  <h3 className="home-country-name">
                    <CountryFlag
                      flag={country.frontmatter.flag}
                      name={country.frontmatter.name}
                      size={22}
                    />
                    {country.frontmatter.name}
                  </h3>
                  <Link
                    href={`/countries/${country.slug}`}
                    aria-label={`${country.frontmatter.name} qöllanmasini öqiş`}
                    className="home-country-guide-link"
                  >
                    Öqiş&nbsp;<span aria-hidden="true">↗</span>
                  </Link>
                  <span className="home-country-toggle" aria-hidden="true" />
                </summary>
                <div className="home-country-body">
                  <nav
                    aria-label={`${country.frontmatter.name} qöllanmasi bölimlari`}
                  >
                    {country.sections.map((section) => (
                      <Link
                        key={section.slug}
                        aria-label={`${country.frontmatter.name}: ${section.frontmatter.navLabel}`}
                        href={`/countries/${country.slug}/${section.slug}`}
                      >
                        {section.frontmatter.navLabel}
                      </Link>
                    ))}
                  </nav>
                </div>
              </details>
            ))}
            <p className="home-country-note">
              Boşqa davlatda öqiş haqida maʼlumot qöşmoqçimisiz?{" "}
              <Link href="/contribute" className="home-text-link">
                Hissa qöşing.
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="home-sources" aria-labelledby="home-sources-title">
        <div className="home-chapter home-sources-layout">
          <div className="home-sources-intro">
            <h2 id="home-sources-title">Qöllanmadagi belgilar</h2>
            <p>
              Ariza muddati haqida öqiyotganingizda maʼlumot kimdan kelganini şu
              uçta belgidan bilasiz.
            </p>
            <Link
              href="/about#sources-and-methodology"
              className="home-text-link"
            >
              Maʼlumotlarni qanday tekşiramiz?
            </Link>
          </div>
          <dl className="home-source-key">
            {sourceLabels.map(({ label, icon: Icon, text }) => (
              <div key={label}>
                <dt>
                  <Icon size={26} aria-hidden="true" />
                  {label}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
