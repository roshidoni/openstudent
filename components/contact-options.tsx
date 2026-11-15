import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { textLink } from "@/lib/styles";

export function ContactOptions() {
  return (
    <ul>
      <li>
        <Link href="/contribute#contribution-form" className={textLink}>
          Taklif yoki xabar yuboriş
        </Link>
        {" "}— tuzatiş, savol yoki talabalik tajribangizni yozing.
      </li>
      {siteConfig.contactEmail ? (
        <li>
          Elektron poçta:{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className={textLink}>
            {siteConfig.contactEmail}
          </a>
        </li>
      ) : null}
      {siteConfig.repositoryUrl ? (
        <li>
          <a href={siteConfig.repositoryUrl} className={textLink}>
            GitHub da loyiha fayllarini oçiş
          </a>
          {" "}— qöllanmani tahrirlang va özgartiriş taklifini yuboring.
        </li>
      ) : null}
    </ul>
  );
}
