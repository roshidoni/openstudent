import { HashIcon } from "@phosphor-icons/react/ssr";
import type { PageHeading } from "@/lib/headings";

export function SectionLinks({
  headings,
  lang,
  onNavigate,
  className = "border-l border-line-strong pl-3",
}: {
  headings: PageHeading[];
  lang?: "en" | "uz";
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <ul aria-label="Şu sahifada" lang="uz" className={className}>
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            lang={lang}
            onClick={onNavigate}
            className="flex min-h-11 items-start gap-2 py-2.5 text-sm leading-relaxed text-ink-2 underline-offset-4 hover:text-accent hover:underline focus-visible:text-accent lg:min-h-7 lg:py-1 lg:text-[13px] lg:leading-snug"
          >
            <HashIcon size={16} aria-hidden="true" className="mt-[3px] shrink-0 text-accent lg:mt-px" />
            <span>{heading.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
