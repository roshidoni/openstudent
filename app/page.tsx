import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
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
    alt: "Latviya universitetining ravoqli asosiy kirişi",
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
    alt: "Malaya universitetining Cyberjaya kampusi asosiy kirişi",
    caption: "Universiti Malaya, Cyberjaya",
  },
];

const preparation = [
  {
    title: "Avval dasturni tanlang.",
    body: "Öqiş tili, qabul talablari va ariza muddatini universitet saytida tekşiring. Bir neçta dasturni yonma-yon soliştiring.",
    href: "/resources",
    label: "Dastur izlaş uçun rasmiy manbalar",
  },
  {
    title: "Xarajatlarni hisoblang.",
    body: "Kontrakt, turar joy va kundalik sarfga hujjat, viza va safar xarajatlarini ham qöşing. Stipendiya nimalarni qoplaşini tekşiring.",
    href: "/start/toolkit#xarajatlarni-hisoblaş",
    label: "Byudjet jadvali",
  },
  {
    title: "Hujjatlarni tayyorlang.",
    body: "Attestat yoki diplom, tarjima va til hujjatiga qöyilgan talablarni aniqlang. Noaniq talab bölsa, qabul bölimidan yozma javob oling.",
    href: "/start/toolkit#universitetga-xat-yoziş",
    label: "Qabul bölimiga xat namunasi",
  },
  {
    title: "Safarni rejalaştiring.",
    body: "Qabul taklifidan keyin viza, suğurta va turar joyni tayyorlang. Kelgaç, universitetda qaysi işlarni bajarişingizni yozib oling.",
    href: "/start/toolkit#safar-va-birinçi-hafta",
    label: "Safar va birinçi hafta röyxati",
  },
];

const informationTypes = [
  {
    title: "Rasmiy maʼlumot",
    body: "Davlat idorasi, elçixona yoki universitet eʼlon qilgan talab. Havolani oçib, asl manbadan tekşirişingiz mumkin.",
  },
  {
    title: "Bizning izoh",
    body: "Jarayonni sodda tilda tuşuntiramiz va tayyorgarlik böyiça yöl körsatamiz. Bu izohlar rasmiy talab örnini bosmaydi.",
  },
  {
    title: "Talaba tajribasi",
    body: "Talaba öz boşidan ötganlarini aytib beradi. Sizda şu jarayon boşqaça keçişi mumkin.",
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
            <p>Özbekistondan xorijga mustaqil topşirayotgan talabalar uçun.</p>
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
                <span>Mustaqil topşiring.</span>
              </span>
            </h1>
            <p className="home-hero-description">
              Dastur tanlaş, xarajatlarni hisoblaş va hujjat tayyorlaş uçun
              özbekça qöllanmalar. Barça maʼlumotlar bepul.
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
                    aria-label={`${country.frontmatter.name} qöllanmasini boşlang`}
                    className="home-country-guide-link"
                  >
                    Boşlang&nbsp;<span aria-hidden="true">↗</span>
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
              Boşqa davlat haqida maʼlumot ulaşmoqçimisiz?{" "}
              <Link href="/contribute" className="home-text-link">
                Hissa qöşing.
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section
        className="home-planning home-frame"
        aria-labelledby="home-planning-title"
      >
        <div className="home-section-intro">
          <h2 id="home-planning-title" className="home-reveal">
            Arizaga tayyorlaning
          </h2>
          <p className="home-reveal">
            <span className="home-guidance-label">Bizning izoh.</span> Qabuldan
            taşqari, öqiş va yaşaşga ham tayyorgarlik köring. Kerakli işlarni
            rejangizga kiriting.
          </p>
        </div>
        <ol className="home-preparation">
          {preparation.map((item) => (
            <li className="home-preparation-item home-reveal" key={item.title}>
              <h3>{item.title}</h3>
              <div>
                <p>{item.body}</p>
                <Link href={item.href} className="home-text-link">
                  {item.label}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-trust" aria-labelledby="home-trust-title">
        <div className="home-frame">
          <div className="home-section-intro">
            <h2 id="home-trust-title" className="home-reveal">
              Manbani tekşiring
            </h2>
            <div className="home-reveal">
              <p>
                Qöllanmalarda maʼlumot turini va qaçon tekşirilganini
                körsatamiz. Ariza topşirişdan oldin talablarni rasmiy havoladan
                qayta tekşiring.
              </p>
              <Link
                href="/about#sources-and-methodology"
                className="home-text-link"
              >
                Manbalar va uslub
              </Link>
            </div>
          </div>
          <dl className="home-information-types">
            {informationTypes.map((item) => (
              <div key={item.title} className="home-reveal">
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/resources"
            className="home-text-link home-source-link home-reveal"
          >
            Rasmiy manbalar töplami
          </Link>
        </div>
      </section>

      <section
        className="home-contribute"
        aria-labelledby="home-contribute-title"
      >
        <div className="home-frame">
          <h2 id="home-contribute-title" className="home-reveal">
            Birinçi qadam:
            <br />
            davlatni tanlang.
          </h2>
          <div className="home-contribute-bottom">
            <p className="home-reveal">
              Qöllanmani öqing, kerakli hujjatlar va muddatlarni yozib oling.
              Savol tuğilsa, qöllanmadagi rasmiy manbaga murojaat qiling.
            </p>
            <Link href="#countries" className="home-button home-reveal">
              Qöllanmani tanlang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
