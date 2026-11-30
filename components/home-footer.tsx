import Link from "next/link";
import type { FooterCountry } from "@/components/site-footer";
import {
  countryDisplayNames,
  footerNav,
  siteConfig,
  type NavItem,
} from "@/lib/site";
import credits from "@/public/images/home/credits.json";
import polandCredits from "@/public/images/home/poland-credits.json";
import malaysiaCredits from "@/public/images/home/malaysia-credits.json";

const homeCredits = [
  ...credits.filter(({ file }) => !file.endsWith("/daugava.jpg")),
  ...polandCredits,
  ...malaysiaCredits,
];

export function HomeFooter({
  navItems,
  countries,
}: {
  navItems: NavItem[];
  countries: FooterCountry[];
}) {
  return (
    <footer lang="uz" className="home-footer">
      <div className="home-chapter">
        <div className="home-footer-row">
          <div>
            <Link href="/" className="home-footer-name">
              {siteConfig.name}
            </Link>
            <p className="home-footer-statement">
              Xorijda mustaqil öqiş uçun bepul özbekça qöllanmalar.
            </p>
          </div>
          <div className="home-footer-links">
            <nav aria-label="Davlatlar">
              <p>Davlatlar</p>
              {countries.map((country) => (
                <Link key={country.slug} href={`/countries/${country.slug}`}>
                  {countryDisplayNames[country.slug] ?? country.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Sayt bölimlari">
              <p>Qöllanmalar</p>
              {navItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Loyiha">
              <p>Loyiha</p>
              {footerNav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="home-footer-bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <details className="home-credits">
            <summary>Suratlar va litsenziyalar</summary>
            <ul>
              {homeCredits.map((credit) => (
                <li key={credit.file}>
                  <a href={credit.page} lang="en">
                    {credit.title}
                  </a>
                  {" — "}
                  {credit.creator},{" "}
                  <a href={credit.licenseUrl} lang="en">
                    {credit.license}
                  </a>
                  . {credit.via}.
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
