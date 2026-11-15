import Image from "next/image";
import Link from "next/link";
import { CountryFlag } from "@/components/country-flag";
import { Guidance } from "@/components/callouts";
import { getAllCountries, getCountrySections } from "@/lib/content";
import { countryDisplayNames } from "@/lib/site";
import university from "@/public/images/home/university.jpg";
import housing from "@/public/images/home/housing.jpg";
import warsaw from "@/public/images/home/poland-warsaw.jpg";
import krakow from "@/public/images/home/poland-krakow.jpg";
import "./home.css";

const planningTopics = [
  {
    title: "Dastur tanlaş va qabul",
    body: "Dasturlarni öqiş tili va qabul talablari böyiça soliştiring. Har biriga ariza topşiriş muddati qaçon tugaşini aniqlang.",
    section: "admissions",
    label: "Qabul",
  },
  {
    title: "Xarajatlar va stipendiyalar",
    body: "Öqiş, turar joy va kundalik xarajatlarni birga hisoblang. Stipendiya kimlarga berilişi, nimalarni qoplaşi va ariza muddatini tekşiring.",
    section: "money",
    label: "Xarajatlar",
    relatedSection: "scholarships",
    relatedLabel: "Stipendiyalar",
  },
  {
    title: "Hujjatlar va viza",
    body: "Attestat yoki diplomingizni tan oldiriş va tarjima qildiriş kerakmi, aniqlang. Viza uçun qaysi hujjatlar kerakligini oldindan bilib oling.",
    section: "documents",
    label: "Hujjatlar",
    relatedSection: "visa",
    relatedLabel: "Viza",
  },
  {
    title: "Kundalik hayot",
    body: "Yotoqxona va ijara şartlarini soliştiring. Suğurta, transport va kundalik ehtiyojlar uçun qança pul ketişini hisoblang.",
    section: "living",
    label: "Kundalik hayot",
  },
];

const informationTypes = [
  {
    title: "Rasmiy maʼlumot",
    body: "Davlat idorasi, elçixona yoki universitet eʼlon qilgan maʼlumot. Talabni özingiz tekşira olişingiz uçun manbaga havola beramiz.",
  },
  {
    title: "Bizning izoh",
    body: "Jarayonni sodda tilda tuşuntiramiz va nimaga eʼtibor berişni aytamiz. Bu izohlar rasmiy talab örnini bosmaydi.",
  },
  {
    title: "Talaba tajribasi",
    body: "Talaba öz boşidan ötganlarini aytib beradi. Sizda şu jarayon boşqaça keçişi mumkin.",
  },
];

const photographs = [
  {
    image: university,
    alt: "Riga şahridagi Latviya universitetining asosiy kirişi",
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
    image: krakow,
    alt: "Krakovdagi Yagellon universiteti Collegium Maius binosining ravoqli kirişi",
    caption: "Collegium Maius, Krakov",
  },
];

export default function HomePage() {
  const countries = getAllCountries().map((country) => ({
    ...country,
    displayName: countryDisplayNames[country.slug] ?? country.frontmatter.name,
    sections: getCountrySections(country.slug),
  }));

  return (
    <div lang="uz" className="os-home">
      <section className="home-hero home-frame" aria-labelledby="home-title">
        <div className="home-hero-main">
          <h1 id="home-title">
            <span className="home-title-line">
              <span>Xorijda öqing.</span>
            </span>
            <span className="home-title-line">
              <span>Arizani özingiz topşiring.</span>
            </span>
          </h1>

        </div>
        <div className="home-hero-bottom">
          <p className="home-hero-description">
            Xorijda öqişga hujjatlarni özingiz tayyorlab, ariza topşirişingiz mumkin.
            Open Student qöllanmalari dastur tanlaş, xarajatlarni hisoblaş
            va topşiriş tartibini örganişga yordam beradi. Barça qöllanmalar bepul.
          </p>
          <Link href="/start" className="home-button">
            Qayerdan boşlayman? <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section
        id="countries"
        className="home-guide"
        aria-labelledby="home-guides"
      >
        <div className="home-frame">
          <div className="home-section-intro">
            <h2 id="home-guides" className="home-reveal">
              Qayerda öqiysiz?
            </h2>
            <p className="home-reveal">
              Qabul tartibi, viza talablari va xarajatlar har bir davlatda har xil.
              Sizni qiziqtirgan davlat qöllanmasidan boşlang.
            </p>
          </div>
          <div className="home-guide-layout">
            <div className="home-campus-pictures">
              {photographs.map(({ image, alt, caption }) => (
                <figure
                  className="home-campus-picture home-photo-reveal"
                  key={caption}
                >
                  <div>
                    <Image
                      src={image}
                      alt={alt}
                      sizes="(max-width: 700px) 45vw, 24vw"
                    />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="home-country-index">
              {countries.map((country) => (
                <article
                  key={country.slug}
                  className="home-country home-reveal"
                >
                  <div className="home-country-heading">
                    <h3>
                      <span className="home-country-name">
                        <CountryFlag
                          flag={country.frontmatter.flag}
                          name={country.displayName}
                          size={28}
                        />
                        {country.displayName}
                      </span>
                    </h3>
                  </div>
                  <div className="home-country-body">
                    <p>{country.frontmatter.summary}</p>
                    <Link
                      href={`/countries/${country.slug}`}
                      className="home-text-link"
                    >
                      {country.displayName} qöllanmasini öqing
                    </Link>
                    <details className="home-country-sections">
                      <summary>Qöllanma bölimlari</summary>
                      <nav aria-label={`${country.displayName} qöllanmasi bölimlari`}>
                      {country.sections.map((section) => (
                        <Link
                          key={section.slug}
                          href={`/countries/${country.slug}/${section.slug}`}
                        >
                          {section.frontmatter.navLabel}
                        </Link>
                      ))}
                    </nav>
                    </details>
                  </div>
                </article>
              ))}
              <p className="home-country-note home-reveal">
                Boşqa davlatda öqiş haqida maʼlumot ulaşmoqçimisiz?{" "}
                <Link href="/contribute" className="home-text-link">
                  Hissa qöşing.
                </Link>
              </p>
              <Link
                href="/countries"
                className="home-text-link home-all-countries home-reveal"
              >
                Barça davlat qöllanmalari
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-planning home-frame"
        aria-labelledby="home-planning-title"
      >
        <div className="home-section-intro">
          <h2 id="home-planning-title" className="home-reveal">
            Rejangizni tuzing
          </h2>
          <p className="home-reveal">
            <Guidance inline>
              Rejangizga faqat qabulni emas, öqiş va yaşaş bilan boğliq
              tayyorgarlikni ham kiriting.
            </Guidance>
          </p>
        </div>
        <div className="home-planning-topics">
          {planningTopics.map((topic) => (
            <article
              className="home-planning-topic home-reveal"
              key={topic.title}
            >
              <h3>{topic.title}</h3>
              <div>
                <p>{topic.body}</p>
                <nav aria-label={`${topic.title}: davlatlar`}>
                  {countries
                    .filter((country) =>
                      country.sections.some(
                        ({ slug }) => slug === topic.section,
                      ),
                    )
                    .map((country) => (
                      <span key={country.slug} className="home-topic-country">
                        <span>{country.displayName}</span>
                        <Link
                          className="home-text-link"
                          aria-label={`${country.displayName}: ${topic.label}`}
                          href={`/countries/${country.slug}/${topic.section}`}
                        >
                          {topic.label}
                        </Link>
                        {topic.relatedSection &&
                          country.sections.some(
                            ({ slug }) => slug === topic.relatedSection,
                          ) && (
                            <Link
                              className="home-related-link"
                              aria-label={`${country.displayName}: ${topic.relatedLabel}`}
                              href={`/countries/${country.slug}/${topic.relatedSection}`}
                            >
                              {topic.relatedLabel}
                            </Link>
                          )}
                      </span>
                    ))}
                </nav>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-trust" aria-labelledby="home-trust-title">
        <div className="home-frame home-trust-layout">
          <div className="home-trust-intro">
            <h2 id="home-trust-title" className="home-reveal">
              Maʼlumot qayerdan olingan?
            </h2>
            <p className="home-reveal">
              Qöllanmalarda rasmiy maʼlumotni öz izohlarimiz va talabalarning
              tajribasidan ajratib körsatamiz. Belgilar nimani anglatadi:
            </p>
            <Link
              className="home-text-link home-reveal"
              href="/about#sources-and-methodology"
            >
              Manbalar va uslub
            </Link>
          </div>
          <div>
            <dl className="home-information-types">
              {informationTypes.map((item) => (
                <div key={item.title} className="home-reveal">
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
            <div className="home-source-links home-reveal">
              <p>
                Qöllanmalarda maʼlumot qaçon tekşirilganini ham körsatamiz.
              </p>
              <nav aria-label="Rasmiy manbalar">
                {countries
                  .filter((country) =>
                    country.sections.some(
                      ({ slug }) => slug === "official-links",
                    ),
                  )
                  .map((country) => (
                    <Link
                      key={country.slug}
                      className="home-text-link"
                      href={`/countries/${country.slug}/official-links`}
                    >
                      {country.displayName} manbalari
                    </Link>
                  ))}
              </nav>
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-contribute"
        aria-labelledby="home-contribute-title"
      >
        <div className="home-frame">
          <h2 id="home-contribute-title" className="home-reveal">
            Avval davlat
            <br /> qöllanmasidan boşlang.
          </h2>
          <div className="home-contribute-bottom">
            <p className="home-reveal">
              Öqib çiqqaç, sizga kerakli hujjatlar va ariza topşiriş muddatlarini
              yozib oling. Xarajatlarni hisoblab, tayyorgarlikka qança vaqt
              kerakligini belgilang.
            </p>
            <Link href="#countries" className="home-button home-reveal">
              Qöllanmani tanlang <span aria-hidden="true">↑</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
