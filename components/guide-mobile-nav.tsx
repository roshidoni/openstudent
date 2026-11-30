"use client";

import { CaretDown, HashIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useCallback, useEffect, useId, useLayoutEffect, useRef } from "react";
import { CountryFlag } from "./country-flag";
import type { GuideNavItem } from "./guide-nav";
import type { FlagSpec } from "@/lib/content";
import type { PageHeading } from "@/lib/headings";

const summaryClass =
  "flex h-full min-h-14 cursor-pointer list-none items-center justify-between gap-1.5 border border-[var(--os-control-line)] bg-canvas px-2 py-2 min-[360px]:gap-2 min-[360px]:px-3 [&::-webkit-details-marker]:hidden";
const panelClass =
  "absolute inset-x-0 top-full z-10 mt-1 max-h-[min(28rem,calc(100dvh-14rem))] space-y-1 overflow-y-auto overscroll-contain border border-[var(--os-control-line)] bg-canvas p-1.5";
const linkClass =
  "flex min-h-11 items-center rounded-md px-3 py-2.5 text-sm leading-relaxed text-ink-2 hover:bg-hover hover:text-accent";

/** Native disclosures remain usable without scripts; enhancement closes them on navigation. */
export function GuideMobileNav({
  items,
  countryName,
  flag,
  currentHref,
  headings,
  contentLanguage,
}: {
  items: GuideNavItem[];
  countryName: string;
  flag?: FlagSpec;
  currentHref: string;
  headings: PageHeading[];
  contentLanguage: "en" | "uz";
}) {
  const groupName = useId();
  const root = useRef<HTMLElement>(null);
  const current = items.find((item) => item.href === currentHref);
  const hasContents = headings.length > 1;
  const columns = hasContents
    ? "grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] max-[359px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
    : "grid-cols-1";

  useLayoutEffect(() => {
    const nav = root.current;
    const layout = nav?.parentElement;
    if (!nav || !layout) return;

    const updateHeight = () => {
      layout.style.setProperty("--guide-toolbar-height", `${nav.offsetHeight}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(nav);
    return () => {
      observer.disconnect();
      layout.style.removeProperty("--guide-toolbar-height");
    };
  }, []);

  const closeMenus = useCallback(() => {
    root.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((details) => {
        details.open = false;
      });
  }, []);

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        closeMenus();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [closeMenus]);

  return (
    <nav
      ref={root}
      lang="uz"
      aria-label={`${countryName}: qöllanma va sahifa bölimlari`}
      className={`sticky top-0 z-30 mb-5 grid gap-2 bg-canvas py-2 lg:hidden print:hidden ${columns}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const details = (event.target as HTMLElement).closest("details");
        if (!details?.open) return;
        event.preventDefault();
        details.open = false;
        details.querySelector("summary")?.focus();
      }}
      onBlur={(event) => {
        // Safari can blur the summary before a tapped link receives its click.
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          closeMenus();
        }
      }}
    >
      <details name={groupName}>
        <summary
          className={summaryClass}
          aria-label={`${countryName}: ${current?.label ?? "Qöllanma"}. Qöllanma bölimlari`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <CountryFlag
              flag={flag}
              name={countryName}
              size={20}
              className={hasContents ? "max-[359px]:hidden" : undefined}
            />
            <span className="min-w-0 wrap-anywhere">
              <span className="block text-sm font-medium">
                {countryName}
              </span>
              <span
                lang={currentHref === items[0]?.href ? "uz" : contentLanguage}
                className="block text-[13px] text-ink-2"
              >
                {current?.label ?? "Qöllanma"}
              </span>
            </span>
          </span>
          <CaretDown
            size={14}
            aria-hidden="true"
            className="shrink-0 text-ink-2"
          />
        </summary>
        <ul className={panelClass}>
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={closeMenus}
                lang={item === items[0] ? "uz" : contentLanguage}
                aria-current={item.href === currentHref ? "page" : undefined}
                className={`${linkClass} ${item.href === currentHref ? "bg-accent-wash font-medium text-accent" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      {hasContents ? (
        <details name={groupName}>
          <summary className={summaryClass}>
            <span className="min-w-0">
              <span className="block text-sm font-medium">Şu sahifada</span>
              <span className="block text-[13px] text-ink-2">
                {headings.length} ta mavzu
              </span>
            </span>
            <CaretDown
              size={14}
              aria-hidden="true"
              className="shrink-0 text-ink-2"
            />
          </summary>
          <ul className={panelClass}>
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  lang={contentLanguage}
                  onClick={closeMenus}
                  className={`${linkClass} gap-2`}
                >
                  <HashIcon size={14} aria-hidden="true" className="mt-1 shrink-0 self-start" />
                  <span>{heading.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </nav>
  );
}
