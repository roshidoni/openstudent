import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { textLink } from "@/lib/styles";

export function ContactOptions({ showFormLink = true }: { showFormLink?: boolean }) {
  if (!showFormLink && !siteConfig.contactEmail && !siteConfig.repositoryUrl) return null;
  return (
    <ul>
      {showFormLink && (
        <li>
          <Link href="/contribute#contribution-form" className={textLink}>
            Xabar yuboriş
          </Link>
        </li>
      )}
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
            GitHubda özgartiriş taklif qiliş
          </a>
        </li>
      ) : null}
    </ul>
  );
}
