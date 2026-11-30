import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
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
