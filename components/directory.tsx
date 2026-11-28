import { ArrowRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { CountryFlag } from "./country-flag";
import { LastReviewed } from "./freshness";
import type { FlagSpec } from "@/lib/content";
import { cardLink, chip, textLink } from "@/lib/styles";

export type DirectoryItem = {
  id: string;
  href: string;
  title: string;
  meta: string;
  summary: string;
  lastReviewed?: string;
  test?: boolean;
};

export type DirectoryGroup = {
  id: string;
  name: string;
  flag?: FlagSpec;
  /** Country guide link; omitted for the "any country" group. */
  guideHref?: string;
  guideLabel?: string;
  emptyMessage?: string;
  items: DirectoryItem[];
};

export function Directory({ groups }: { groups: DirectoryGroup[] }) {
  return (
    <>
      {groups.length > 1 ? (
        <nav aria-label="Davlatni tanlang" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className={chip}>
                  {group.guideHref ? (
                    <CountryFlag
                      flag={group.flag}
                      name={group.name}
                      size={14}
                    />
                  ) : null}
                  {group.name}
                  <span className="text-ink-4">{group.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="mt-6">
        {groups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="border-t border-line py-10 first:border-t-0"
          >
            <div className={`flex ${group.emptyMessage ? "flex-col items-start gap-2" : "flex-wrap items-baseline justify-between gap-x-6 gap-y-2"}`}>
              <h2
                id={`${group.id}-title`}
                className="flex items-center gap-2.5 text-xl font-medium tracking-tight text-ink"
              >
                {group.guideHref ? (
                  <CountryFlag flag={group.flag} name={group.name} size={22} />
                ) : null}
                {group.name}
              </h2>
              {group.emptyMessage ? (
                <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-2">
                  {group.emptyMessage}
                </p>
              ) : null}
              {group.guideHref ? (
                <Link
                  href={group.guideHref}
                  className={`inline-flex items-center gap-1 text-sm ${group.emptyMessage ? `min-h-11 ${textLink}` : "font-medium text-accent hover:underline hover:underline-offset-3"}`}
                >
                  {group.guideLabel ?? `${group.name} qöllanmasi`}
                  <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
                </Link>
              ) : null}
            </div>
            {group.items.length > 0 ? (
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.id} id={item.id} lang={item.test ? "en" : "uz"}>
                    <Link
                      href={item.href}
                      className={`${cardLink} flex h-full flex-col p-5 ${item.test ? "border-dashed" : ""}`}
                    >
                      <span className="font-medium text-ink group-hover:text-accent">
                        {item.title}
                      </span>
                      <span className="mt-1 text-sm text-ink-3">{item.meta}</span>
                      <span className="mt-3 block text-base leading-relaxed text-ink-2">
                        {item.summary}
                      </span>
                      {item.lastReviewed ? (
                        <span className="mt-auto pt-4">
                          <LastReviewed date={item.lastReviewed} />
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </>
  );
}
