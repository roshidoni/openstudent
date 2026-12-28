import Image from "next/image";
import Link from "next/link";
import { CountryFlag } from "@/components/country-flag";
import { getAllCountries } from "@/lib/content";
import { footerNav, siteConfig } from "@/lib/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const countries = getAllCountries();

  return (
    <footer lang="uz" className={styles.footer}>
      <div className={styles.brand}>
        <Link href="/" className={styles.name}>
          <Image src="/icon.svg" width={24} height={24} alt="" />
          {siteConfig.name}
        </Link>
        <span>© {new Date().getFullYear()}</span>
      </div>
      <nav className={styles.sections} aria-label="Sayt bölimlari">
        {footerNav.sections.map(({ label, href }) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
      <nav className={styles.countries} aria-label="Davlatlar">
        {countries.map(({ slug, frontmatter: { name, flag } }) => (
          <Link href={`/countries/${slug}`} key={slug}>
            <CountryFlag name={name} flag={flag} size={19} />
            {name}
          </Link>
        ))}
      </nav>
      <nav className={styles.project} aria-label="Loyiha">
        {footerNav.project.map(({ label, href }) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
    </footer>
  );
}
