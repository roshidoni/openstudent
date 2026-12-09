import Image from "next/image";
import Link from "next/link";
import { footerNav, siteConfig, type NavItem } from "@/lib/site";
import styles from "./site-footer.module.css";

type FooterCountry = {
  slug: string;
  name: string;
};

export function SiteFooter({
  navItems,
  countries,
}: {
  navItems: NavItem[];
  countries: FooterCountry[];
}) {
  return (
    <footer lang="uz" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.row}>
          <div>
            <Link href="/" className={styles.name}>
              <Image src="/icon.svg" width={44} height={44} alt="" />
              {siteConfig.name}
            </Link>
            <p className={styles.statement}>
              Xorijda mustaqil öqiş uçun bepul özbekça qöllanmalar.
            </p>
          </div>
          <div className={styles.links}>
            <nav aria-label="Davlatlar">
              <p>Davlatlar</p>
              {countries.map((country) => (
                <Link key={country.slug} href={`/countries/${country.slug}`}>
                  {country.name}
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
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
