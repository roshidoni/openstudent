import Image from "next/image";
import Link from "next/link";
import { footerNav, siteConfig, type NavItem } from "@/lib/site";
import blackheads from "@/public/images/stickers/blackheads.webp";
import clocktower from "@/public/images/stickers/clocktower.webp";
import krakow from "@/public/images/stickers/krakow.webp";
import langkawi from "@/public/images/stickers/langkawi.webp";
import petronas from "@/public/images/stickers/petronas.webp";
import riga from "@/public/images/stickers/riga.webp";
import tram from "@/public/images/stickers/tram.webp";
import styles from "./site-footer.module.css";

// Ordered from the back of the stack to the front.
const stickers = {
  riga,
  krakow,
  clocktower,
  petronas,
  blackheads,
  langkawi,
  tram,
};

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
      <div className={styles.row}>
        <div>
          <Link href="/" className={styles.name}>
            <Image src="/icon.svg" width={40} height={40} alt="" />
            {siteConfig.name}
          </Link>
          <p className={styles.statement}>
            Xorijda öqiş uçun özbekça qöllanmalar.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {siteConfig.name}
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
            <p>Sayt bölimlari</p>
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
      <div className={styles.stickers} aria-hidden="true">
        {Object.entries(stickers).map(([name, src]) => (
          <Image
            key={name}
            className={styles[name]}
            src={src}
            sizes="auto, (max-width: 560px) 45vw, 33vw"
            alt=""
            draggable={false}
          />
        ))}
      </div>
    </footer>
  );
}
