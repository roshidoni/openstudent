import { Newsreader } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowRightIcon, GlobeHemisphereEastIcon } from "@phosphor-icons/react/ssr";
import { CountryShortcuts } from "@/components/recent-country";
import { getAllCountries, getCountrySections } from "@/lib/content";
import { aboutLink, startLink } from "@/lib/site";
import university from "@/public/images/home/university.jpg";
import housing from "@/public/images/home/housing.jpg";
import warsaw from "@/public/images/home/poland-warsaw.jpg";
import malaysia from "@/public/images/home/malaysia-entrance.jpg";
import styles from "./home-guides.module.css";
import "./home.css";

const newsreader = Newsreader({ weight: "500", subsets: ["latin", "latin-ext"], display: "swap" });

type GuideIllustration = {
  portraitPosition: string;
  color: string;
};

const illustrations: Partial<Record<string, GuideIllustration>> = {
  latvia: { portraitPosition: "17%", color: "#193d70" },
  malaysia: { portraitPosition: "86%", color: "#0c594f" },
  poland: { portraitPosition: "88%", color: "#9b3929" },
};

// Use the pre-encoded artwork directly to avoid resizing fine linework at request time.
function coverSrcSet(slug: string, format: "avif" | "webp") {
  const path = `/images/guide/${slug}`;
  return `${path}-small.${format} 400w, ${path}.${format} 800w`;
}

// Account for the width cropped by object-fit: cover, especially on portrait books.
const coverSizes = "(max-width: 600px) 60vw, (max-width: 1340px) 35vw, 460px";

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
  const countries = getAllCountries();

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
            <Link href={aboutLink.href} className="home-text-link">
              {aboutLink.label}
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
                countries={countries.map(({ slug, frontmatter: { name, flag } }) => ({
                  slug,
                  name,
                  flag,
                  sections: getCountrySections(slug).map((section) => section.slug),
                }))}
              />
              <Link href={startLink.href} className="home-text-link">
                {startLink.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.guides} id="countries" aria-labelledby="home-guides">
        <h2 id="home-guides">Davlat qöllanmalari</h2>
        <ul className={`${styles.grid} ${newsreader.className}`}>
          {countries.map(({ slug, frontmatter: { name } }) => {
            const image = illustrations[slug];
            return (
              <li key={slug} id={`country-${slug}`}>
                <Link
                  href={`/countries/${slug}`}
                  className={styles.book}
                  style={{
                    "--cover-color": image?.color,
                    "--portrait-position": image?.portraitPosition,
                  } as CSSProperties}
                  aria-label={`${name} qöllanmasi`}
                >
                  <div className={styles.cover}>
                    <h3 className={styles.title}>
                      <span>{name}</span>
                      <ArrowRightIcon aria-hidden="true" size={24} />
                    </h3>
                    <div className={styles.art}>
                      {image ? (
                        <picture>
                          <source type="image/avif" srcSet={coverSrcSet(slug, "avif")} sizes={coverSizes} />
                          <img
                            src={`/images/guide/${slug}-small.webp`}
                            srcSet={coverSrcSet(slug, "webp")}
                            sizes={coverSizes}
                            width={400}
                            height={200}
                            loading="lazy"
                            decoding="async"
                            alt=""
                          />
                        </picture>
                      ) : (
                        <GlobeHemisphereEastIcon aria-hidden="true" size={80} weight="duotone" />
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
