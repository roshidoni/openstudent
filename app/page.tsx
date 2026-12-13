import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { CountryFlag } from "@/components/country-flag";
import { CountryShortcuts } from "@/components/recent-country";
import { getAllCountries, getCountrySections } from "@/lib/content";
import university from "@/public/images/home/university.jpg";
import housing from "@/public/images/home/housing.jpg";
import warsaw from "@/public/images/home/poland-warsaw.jpg";
import malaysia from "@/public/images/home/malaysia-entrance.jpg";
import riga from "@/public/images/home/riga.jpg";
import krakow from "@/public/images/home/poland-krakow.jpg";
import "./home.css";

const guidePhotos: Record<string, { image: StaticImageData; caption: string } | undefined> = {
  latvia: { image: riga, caption: "Riga, Latviya" },
  malaysia: { image: malaysia, caption: "Universiti Malaya, Cyberjaya" },
  poland: { image: krakow, caption: "Yagellon universiteti, Krakov" },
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
              Open Student haqida
            </Link>
          </div>
          <div className="home-hero-copy">
            <h1 id="home-title">
              <span className="home-title-line">
                <span>Xorijda öqimoqçimisiz?</span>
              </span>
              <span className="home-title-line">
                <span>Arizani özingiz topşiring.</span>
              </span>
            </h1>
            <p className="home-hero-description">
              Qabul talablarini tekşiriş va hujjatlarni tayyorlaş uçun özbekça qöllanmalar.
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
                Open Student haqida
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
          <h2 id="home-guides" className="home-guide-title home-reveal">
            Qaysi davlatda öqimoqçisiz?
          </h2>
          <fieldset className="home-country-index">
            <legend className="sr-only">Davlatni tanlang</legend>
            <div className="home-country-picker">
              {countries.map(({ slug, frontmatter, sections }, index) => {
                const photo = guidePhotos[slug];
                return (
                  <Fragment key={slug}>
                    <label className="home-country-label">
                      <input
                        type="radio"
                        name="home-country"
                        defaultChecked={index === 0}
                        aria-controls={`guide-panel-${slug}`}
                      />
                      <CountryFlag flag={frontmatter.flag} name={frontmatter.name} size={23} />
                      {frontmatter.name}
                    </label>
                    <article className="home-country-panel" id={`guide-panel-${slug}`} aria-labelledby={`guide-title-${slug}`}>
                      {photo && (
                        <figure className="home-guide-photo">
                          <Image src={photo.image} alt="" sizes="(max-width: 700px) 100vw, (max-width: 1280px) 43vw, 530px" />
                          <figcaption>{photo.caption}</figcaption>
                        </figure>
                      )}
                      <div className="home-guide-contents">
                        <h3 id={`guide-title-${slug}`}>{frontmatter.name} qöllanmasi</h3>
                        <nav aria-label={`${frontmatter.name} qöllanmasi bölimlari`}>
                          {sections.map(({ slug: sectionSlug, frontmatter: section }) => (
                            <Link key={sectionSlug} href={`/countries/${slug}/${sectionSlug}`}>
                              {section.navLabel}
                            </Link>
                          ))}
                        </nav>
                        <Link className="home-guide-open" href={`/countries/${slug}`} aria-label={`${frontmatter.name} qöllanmasini öqiş`}>
                          Qöllanmani öqiş <ArrowRight size={20} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </Fragment>
                );
              })}
            </div>
          </fieldset>
          <p className="home-country-note">
            Boşqa davlatda öqiş haqida maʼlumot qöşmoqçimisiz?{" "}
            <Link href="/contribute" className="home-text-link">Hissa qöşing.</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
