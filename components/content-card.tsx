import Link from "next/link";
import type { ReactNode } from "react";

export function ContentCard({
  href,
  title,
  description,
  eyebrow,
  footer,
}: {
  href: string;
  title: string;
  description: string;
  eyebrow?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="-mx-6 block border-b border-line px-6 py-8 transition-colors duration-200 ease-out hover:bg-hover"
    >
      {eyebrow ? (
        <div className="mb-2 text-sm font-medium text-ink-3">{eyebrow}</div>
      ) : null}
      <h2 className="text-lg font-medium text-ink">{title}</h2>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-2">
        {description}
      </p>
      {footer ? <div className="mt-3 text-sm text-ink-3">{footer}</div> : null}
    </Link>
  );
}
