import { ArrowSquareOut } from "@phosphor-icons/react/ssr";
import type { SourceLink } from "@/lib/content";
import { textLink } from "@/lib/styles";

export function Sources({
  links,
  title = "Manbalar",
}: {
  links: SourceLink[];
  title?: string;
}) {
  if (!links?.length) return null;
  return (
    <div className="not-prose my-8">
      <p lang="uz" className="mb-3 text-sm font-medium text-ink">
        {title}
      </p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.url} className="flex items-start gap-2 text-sm">
            <ArrowSquareOut
              size={14}
              weight="regular"
              aria-hidden="true"
              className="mt-1 shrink-0 text-ink-4"
            />
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              {link.label}
              <span className="sr-only"> (yangi oynada oçiladi)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
