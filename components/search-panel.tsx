"use client";

import { CalculatorIcon, ListChecksIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useId,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  excerpt,
  groupResults,
  rankResults,
  splitHighlight,
  tokenizeQuery,
  type SearchDoc,
  type RankedSearchDoc,
} from "@/lib/search";
import { chip } from "@/lib/styles";

function resultUrl({ doc, topic }: RankedSearchDoc) {
  return topic ? `${doc.url}#${topic.id}` : doc.url;
}

const typeLabels: Record<SearchDoc["type"], string> = {
  "Country guide": "Davlat qöllanmasi",
  Scholarship: "Stipendiya",
  Resource: "Manba",
  Page: "Sahifa",
};

const SUGGESTIONS = [
  { label: "Viza", query: "viza" },
  { label: "Stipendiyalar", query: "stipendiya" },
  { label: "Apostil", query: "apostil" },
  { label: "Yaşaş ruxsatnomasi", query: "ruxsatnoma" },
] as const;

function GuideShortcuts({
  index,
  onNavigate,
}: {
  index: SearchDoc[];
  onNavigate: (url: string) => void;
}) {
  const countries = new Map<string, { checklist?: string; costs?: string }>();
  for (const doc of index) {
    if (doc.type !== "Country guide") continue;
    const links = countries.get(doc.group) ?? {};
    if (doc.url.endsWith("/checklist")) links.checklist = doc.url;
    if (doc.url.endsWith("/money")) links.costs = doc.url;
    if (links.checklist || links.costs) countries.set(doc.group, links);
  }
  if (!countries.size) return null;

  const linkStyle = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline";
  return (
    <ul className="mt-4 border-t border-line pt-2" aria-label="Tayyorgarlik röyxatlari va xarajatlar">
      {[...countries].map(([country, { checklist, costs }]) => (
        <li key={country} className="flex flex-wrap items-center gap-x-3 sm:gap-x-6">
          <span className="mr-auto text-[15px] font-semibold">{country}</span>
          {checklist && (
            <Link href={checklist} prefetch={false} onNavigate={() => onNavigate(checklist)} className={linkStyle}>
              <ListChecksIcon size={18} aria-hidden="true" className="max-[359px]:hidden" />
              <span className="sr-only">{country} — </span>Röyxat
            </Link>
          )}
          {costs && (
            <Link href={costs} prefetch={false} onNavigate={() => onNavigate(costs)} className={linkStyle}>
              <CalculatorIcon size={18} aria-hidden="true" className="max-[359px]:hidden" />
              <span className="sr-only">{country} — </span>Xarajatlar
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

function Highlighted({ text, tokens }: { text: string; tokens: string[] }) {
  return (
    <>
      {splitHighlight(text, tokens).map((part, index) =>
        part.match ? (
          <mark
            key={`${part.text}-${index}`}
            className="rounded-sm bg-accent-soft text-ink"
          >
            {part.text}
          </mark>
        ) : (
          <span key={`${part.text}-${index}`}>{part.text}</span>
        ),
      )}
    </>
  );
}

export type SearchPosition = {
  query: string;
  activeIndex: number;
  scrollTop: number;
};

export function SearchPanel({
  index,
  autoFocus = false,
  inputId,
  initialPosition,
  leading,
  trailing,
  onNavigate,
}: {
  index: SearchDoc[];
  autoFocus?: boolean;
  inputId: string;
  initialPosition: SearchPosition;
  leading?: ReactNode;
  trailing?: ReactNode;
  onNavigate: (url: string, position: SearchPosition) => void;
}) {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialPosition.query);
  const [activeIndex, setActiveIndex] = useState(initialPosition.activeIndex);

  const tokens = useMemo(() => tokenizeQuery(query), [query]);
  const ranked = useMemo(
    () => (tokens.length === 0 ? [] : rankResults(index, tokens)),
    [index, tokens],
  );
  const groups = useMemo(() => groupResults(ranked), [ranked]);
  const displayed = useMemo(
    () => groups.flatMap((group) => group.results),
    [groups],
  );
  const groupStarts = useMemo(
    () =>
      groups.map((_, index) =>
        groups
          .slice(0, index)
          .reduce((sum, group) => sum + group.results.length, 0),
      ),
    [groups],
  );

  const updateQuery = (next: string) => {
    setQuery(next);
    setActiveIndex(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  };

  const recordNavigation = (url: string, selectedIndex = activeIndex) => {
    onNavigate(url, {
      query,
      activeIndex: selectedIndex,
      scrollTop: listRef.current?.scrollTop ?? 0,
    });
  };

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = initialPosition.scrollTop;
  }, [initialPosition]);

  const selectWithKeyboard = (index: number) => {
    setActiveIndex(index);
    const list = listRef.current;
    const option = document.getElementById(`${listId}-option-${index}`);
    if (!list || !option) return;

    const listBounds = list.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();
    if (optionBounds.top < listBounds.top) {
      list.scrollTop -= listBounds.top - optionBounds.top;
    } else if (optionBounds.bottom > listBounds.bottom) {
      list.scrollTop += optionBounds.bottom - listBounds.bottom;
    }
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = displayed.length;
    if (count === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      selectWithKeyboard((activeIndex + step + count) % count);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const url = resultUrl(displayed[activeIndex] ?? displayed[0]);
      recordNavigation(url);
      router.push(url);
    }
  };

  const activeId =
    ranked.length > 0 ? `${listId}-option-${activeIndex}` : undefined;

  return (
    <div lang="uz" className="flex min-h-0 flex-col">
      <div className="flex min-h-14 shrink-0 items-center gap-3 border-b-2 border-line pr-4 has-[input:focus-visible]:border-accent">
        <label htmlFor={inputId} className="flex min-w-0 flex-1 cursor-text items-center gap-3 self-stretch pl-4">
          <span className="sr-only">Qidiriş</span>
          {leading}
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            inputMode="search"
            role="combobox"
            aria-expanded={ranked.length > 0}
            aria-controls={ranked.length > 0 ? listId : undefined}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Qabul, hujjatlar, stipendiyalar…"
            autoFocus={autoFocus}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 appearance-none rounded-sm border-0 bg-transparent px-1 text-base text-ink placeholder:text-ink-3"
          />
        </label>
        {trailing}
      </div>

      <div aria-live="polite" className="flex min-h-0 flex-col">
        {query.trim() === "" ? (
          <div className="overflow-y-auto px-4 py-5">
            <ul className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <li key={suggestion.query}>
                  <button
                    type="button"
                    onClick={() => {
                      updateQuery(suggestion.query);
                      inputRef.current?.focus();
                    }}
                    className={chip}
                  >
                    {suggestion.label}
                  </button>
                </li>
              ))}
            </ul>
            <GuideShortcuts index={index} onNavigate={recordNavigation} />
          </div>
        ) : ranked.length === 0 ? (
          <div className="overflow-y-auto px-4 py-5 text-sm text-ink-2">
            <p>“{query}” böyiça natija topilmadi. Boşqa söz bilan qidiring.</p>
            <Link
              href="/countries"
              onNavigate={() => recordNavigation("/countries")}
              className="mt-3 inline-flex min-h-11 items-center text-accent underline underline-offset-3"
            >
              Davlat qöllanmalari
            </Link>
          </div>
        ) : (
          <>
            <p className="shrink-0 px-4 pt-3 pb-1 text-sm text-ink-3">
              {ranked.length} ta natija
            </p>
            <div
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Qidiruv natijalari"
              className="max-h-[min(24rem,50dvh)] overflow-y-auto overscroll-contain"
            >
              {groups.map((group, groupPosition) => {
                const start = groupStarts[groupPosition] ?? 0;
                return (
                  <div key={group.label} role="group" aria-label={group.label}>
                    <p className="px-4 pt-3 pb-1 text-sm font-medium text-ink">
                      {group.label}
                    </p>
                    {group.results.map((result, groupIndex) => {
                      const { doc, topic } = result;
                      const countryPrefix = `${group.label}: `;
                      const title = group.label === doc.group && doc.type === "Country guide" && doc.title.startsWith(countryPrefix)
                        ? doc.title.slice(countryPrefix.length)
                        : doc.title;
                      const url = resultUrl(result);
                      const indexInList = start + groupIndex;
                      const selected = indexInList === activeIndex;
                      return (
                        <div
                          key={doc.url}
                          lang={doc.lang}
                          id={`${listId}-option-${indexInList}`}
                          role="option"
                          aria-selected={selected}
                        >
                          <Link
                            href={url}
                            tabIndex={-1}
                            onNavigate={() => recordNavigation(url, indexInList)}
                            onMouseEnter={() => setActiveIndex(indexInList)}
                            className={`block px-4 py-3 transition-colors duration-200 ease-out ${
                              selected ? "bg-accent-wash" : "hover:bg-hover"
                            }`}
                          >
                            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span
                                lang={doc.titleLang}
                                className="font-medium text-ink"
                              >
                                <Highlighted text={topic?.text ?? title} tokens={tokens} />
                              </span>
                              <span lang="uz" className="text-sm text-ink-3">
                                {topic ? title : typeLabels[doc.type]}
                              </span>
                            </span>
                            <span className={`mt-1 text-sm leading-relaxed text-ink-2 sm:line-clamp-none ${topic ? "line-clamp-3" : "line-clamp-2"}`}>
                              <Highlighted
                                text={topic?.preview || excerpt(doc, tokens)}
                                tokens={tokens}
                              />
                            </span>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
