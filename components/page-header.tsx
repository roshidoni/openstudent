import type { ReactNode } from "react";

export function PageHeader({
  title,
  titleLang,
  description,
  eyebrow,
  meta,
  compact = false,
}: {
  title: string;
  titleLang?: "en" | "uz";
  description?: string;
  eyebrow?: ReactNode;
  meta?: ReactNode;
  compact?: boolean;
}) {
  return (
    <header className={compact ? "mb-5 lg:mb-8" : "mb-12"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium text-ink-2">{eyebrow}</p>
      ) : null}
      <h1 lang={titleLang} className="max-w-3xl text-3xl font-medium tracking-tight text-balance text-ink sm:text-4xl sm:leading-[1.15]">
        {title}
      </h1>
      {description ? (
        <p className="page-description mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
          {description}
        </p>
      ) : null}
      {meta ? <div className={compact ? "mt-3" : "mt-6"}>{meta}</div> : null}
    </header>
  );
}
