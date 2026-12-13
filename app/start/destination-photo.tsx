import { GlobeHemisphereEastIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import latvia from "@/public/images/home/credits.json";
import malaysia from "@/public/images/home/malaysia-credits.json";
import poland from "@/public/images/home/poland-credits.json";
import styles from "./start.module.css";

const prints = [
  { slug: "latvia", name: "Latviya", place: "Riga", code: "LV", photo: latvia[0] },
  { slug: "poland", name: "Polşa", place: "Varşava", code: "PL", photo: poland[0] },
  { slug: "malaysia", name: "Malayziya", place: "Kiberjaya", code: "MY", photo: malaysia[0] },
];

type Country = { slug: string; name: string };

export function DestinationPhoto({ country, sizes = "(max-width: 760px) 65vw, (max-width: 1440px) 50vw, 720px" }: { country: Country; sizes?: string }) {
  const print = prints.find(({ slug }) => slug === country.slug);
  return (
    <span className={styles.photo} style={{ viewTransitionName: `journey-photo-${country.slug}` }}>
      {print ? <Image
        src={print.photo.file} width={print.photo.width} height={print.photo.height} alt=""
        sizes={sizes}
      /> : <GlobeHemisphereEastIcon className={styles.world} weight="thin" aria-hidden="true" />}
    </span>
  );
}

export function cityName(slug: string) {
  return prints.find((print) => print.slug === slug)?.place;
}

export function PhotoCredits() {
  return (
    <details className={styles.credits}>
      <summary><InfoIcon aria-hidden="true" /><span>Surat mualliflari</span></summary>
      <div className={styles.creditList}>
        <ul>{prints.map(({ slug, name, photo }) => (
          <li key={slug}>{name} · <a href={photo.page}>{photo.creator}</a> · <a href={photo.licenseUrl}>{photo.license}</a></li>
        ))}</ul>
        <p>Suratlar ekran ölçamiga moslab kesilgan.</p>
      </div>
    </details>
  );
}
