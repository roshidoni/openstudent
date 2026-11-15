import { CaretLeft, CaretRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { GuideNavItem } from "./guide-nav";

export function GuidePager({
  items,
  currentHref,
  contentLanguage,
}: {
  items: GuideNavItem[];
  currentHref: string;
  contentLanguage: "en" | "uz";
}) {
  const index = items.findIndex((item) => item.href === currentHref);
  if (index < 0 || items.length < 2) return null;

  const prev = items[index - 1];
  const next = items[index + 1];

  return (
    <nav
      lang="uz"
      aria-label="Qöllanma bölimlari"
      className="mt-16 border-t border-line pt-8"
    >
      <div
        className={`flex flex-col gap-3 sm:flex-row ${prev ? "sm:justify-between" : "sm:justify-end"}`}
      >
        {prev ? (
          <Link
            href={prev.href}
            className="os-btn os-btn-secondary flex items-start gap-2 rounded-xl border border-line-strong bg-canvas px-4 py-3 hover:bg-hover sm:min-w-[14rem] sm:max-w-[48%]"
          >
            <CaretLeft
              size={16}
              weight="regular"
              aria-hidden="true"
              className="mt-1 shrink-0 text-ink-3"
            />
            <span>
              <span className="block text-[13px] text-ink-3">Oldingi</span>
              <span
                lang={prev === items[0] ? "uz" : contentLanguage}
                className="mt-0.5 block text-sm font-medium text-ink"
              >
                {prev.label}
              </span>
            </span>
          </Link>
        ) : null}
        {next ? (
          <Link
            href={next.href}
            className="os-btn os-btn-secondary flex items-start justify-end gap-2 rounded-xl border border-line-strong bg-canvas px-4 py-3 text-right hover:bg-hover sm:ml-auto sm:min-w-[14rem] sm:max-w-[48%]"
          >
            <span>
              <span className="block text-[13px] text-ink-3">Keyingi</span>
              <span
                lang={contentLanguage}
                className="mt-0.5 block text-sm font-medium text-ink"
              >
                {next.label}
              </span>
            </span>
            <CaretRight
              size={16}
              weight="regular"
              aria-hidden="true"
              className="mt-1 shrink-0 text-ink-3"
            />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
