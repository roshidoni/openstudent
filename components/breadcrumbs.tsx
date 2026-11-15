import { CaretRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = {
  label: string;
  href?: string;
  leading?: ReactNode;
  lang?: "en" | "uz";
};

/** Home is always first; the last crumb is the current page. */
export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  const crumbs: Crumb[] = [{ label: "Boş sahifa", href: "/" }, ...items];

  return (
    <nav lang="uz" aria-label="Sahifa manzili" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-ink-3">
        {crumbs.map((crumb, index) => {
          const current = index === crumbs.length - 1;
          return (
            <li key={crumb.href ?? crumb.label} lang={crumb.lang} className="inline-flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <CaretRight
                  size={12}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0 text-ink-4"
                />
              ) : null}
              {current || !crumb.href ? (
                <span
                  aria-current={current ? "page" : undefined}
                  className="inline-flex min-w-0 items-center gap-1.5 truncate font-medium text-ink-2"
                >
                  {crumb.leading}
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="inline-flex items-center gap-1.5 rounded-sm transition-colors duration-200 ease-out hover:text-accent"
                >
                  {crumb.leading}
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
