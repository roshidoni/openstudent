import { Newsreader } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon, CaretDownIcon, GlobeHemisphereEastIcon, ListBulletsIcon } from "@phosphor-icons/react/ssr";
import { CountryFlag } from "@/components/country-flag";
import { CountryShortcuts } from "@/components/recent-country";
import { getAllCountries, getCountrySections } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import university from "@/public/images/home/university.jpg";
import housing from "@/public/images/home/housing.jpg";
import warsaw from "@/public/images/home/poland-warsaw.jpg";
import malaysia from "@/public/images/home/malaysia-entrance.jpg";
import latviaSmall from "@/public/images/guide/latvia-small.webp";
import latviaLarge from "@/public/images/guide/latvia.webp";
import malaysiaSmall from "@/public/images/guide/malaysia-small.webp";
import malaysiaLarge from "@/public/images/guide/malaysia.webp";
import polandSmall from "@/public/images/guide/poland-small.webp";
import polandLarge from "@/public/images/guide/poland.webp";
import styles from "./home-guides.module.css";
import "./home.css";

const newsreader = Newsreader({ subsets: ["latin", "latin-ext"], display: "swap" });

const illustrations: Partial<Record<string, { small: StaticImageData; large: StaticImageData }>> = {
  latvia: { small: latviaSmall, large: latviaLarge },
  malaysia: { small: malaysiaSmall, large: malaysiaLarge },
  poland: { small: polandSmall, large: polandLarge },
};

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
    caption: "Varşava universiteti kutubxonasi",
  },
  {
    image: housing,
    alt: "Riga texnika universitetining Olaines köçasidagi talabalar turar joyi",
    caption: "Riga texnika universiteti yotoqxonasi",
  },
  {
    image: malaysia,
    alt: "Universiti Malaya Cyberjaya kampusining kiriş qismi",
    caption: "Universiti Malaya, Cyberjaya",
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
            <figure className="home-masthead-photo" key={caption} tabIndex={0}>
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
            <Link href="/about" className="home-text-link">
              {siteConfig.name} haqida
            </Link>
          </div>
          <div className="home-hero-copy">
            <h1 id="home-title">
              <span className="home-title-line">
                <span>Xorijda öqişga</span>
              </span>
              <span className="home-title-line">
                <span>özingiz ariza bering.</span>
              </span>
            </h1>
            <p className="home-hero-description">
              Qabul, viza va xorijda student sifatida yaşaş haqida özbekça qöllanmalar.
            </p>
            <div className="home-hero-actions">
              <CountryShortcuts
                countries={countries.map(({ slug, frontmatter: { name, flag }, sections }) => ({
                  slug,
                  name,
                  flag,
                  sections: sections.map((section) => section.slug),
                }))}
              />
              <Link href="/start" className="home-text-link">
                Qayerdan boşlayman?
              </Link>
              <Link href="/about" className="home-text-link home-mobile-about">
                {siteConfig.name} haqida
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.guides} id="countries" aria-labelledby="home-guides">
        <div className={styles.heading}>
          <h2 className={newsreader.className} id="home-guides">Davlat qöllanmalari</h2>
          <Link href="/countries">
            Barça bölimlar <ArrowRightIcon size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className={styles.grid}>
          {countries.map(({ slug, frontmatter: { name, flag }, sections }) => {
            const image = illustrations[slug];
            return (
              <li key={slug} id={`country-${slug}`} className={styles.card}>
                <Link href={`/countries/${slug}`} className={styles.cover}>
                  <span className={styles.art}>
                    {image ? (
                      <picture>
                        <source
                          type="image/webp"
                          srcSet={`${image.small.src} ${image.small.width}w, ${image.large.src} ${image.large.width}w`}
                          sizes="(max-width: 760px) 35vw, (max-width: 1350px) 29vw, 385px"
                        />
                        <Image src={image.small} alt="" unoptimized />
                      </picture>
                    ) : (
                      <GlobeHemisphereEastIcon aria-hidden="true" size={80} weight="duotone" />
                    )}
                  </span>
                  <span className={styles.title}>
                    <CountryFlag flag={flag} name={name} size={26} />
                    {name}
                    <ArrowRightIcon aria-hidden="true" size={23} />
                  </span>
                </Link>
                {sections.length > 0 && (
                  <details className={styles.sections}>
                    <summary>
                      <ListBulletsIcon aria-hidden="true" size={19} />
                      <span className="sr-only">{name} qöllanmasi, </span>
                      {sections.length} ta bölim
                      <CaretDownIcon aria-hidden="true" size={16} />
                    </summary>
                    <ol>
                      {sections.map((section) => (
                        <li key={section.slug}>
                          <Link href={`/countries/${slug}/${section.slug}`} prefetch={false}>
                            <span className="sr-only">{name} — </span>
                            {section.frontmatter.navLabel}
                            <ArrowRightIcon size={16} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
