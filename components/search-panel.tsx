"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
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
} from "@/lib/search";
import { chip } from "@/lib/styles";

const typeLabels: Record<SearchDoc["type"], string> = {
  "Country guide": "Davlat qöllanmasi",
  University: "Universitet",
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

export function SearchPanel({
  index,
  autoFocus = false,
  inputId,
  leading,
  trailing,
  onNavigate,
}: {
  index: SearchDoc[];
  autoFocus?: boolean;
  inputId: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const tokens = tokenizeQuery(query);
  const ranked = useMemo(
    () => (tokens.length === 0 ? [] : rankResults(index, tokens)),
    [index, tokens],
  );
  const groups = useMemo(() => groupResults(ranked), [ranked]);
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
  };

  const goTo = (url: string) => {
    onNavigate?.();
    router.push(url);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (ranked.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % ranked.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        current <= 0 ? ranked.length - 1 : current - 1,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const displayed = groups.flatMap((group) => group.results);
      const target = displayed[activeIndex] ?? displayed[0];
      if (target) goTo(target.doc.url);
    }
  };

  const activeId =
    ranked.length > 0 ? `${listId}-option-${activeIndex}` : undefined;

  useEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !option) return;

    const listBounds = list.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();
    if (optionBounds.top < listBounds.top) {
      list.scrollTop -= listBounds.top - optionBounds.top;
    } else if (optionBounds.bottom > listBounds.bottom) {
      list.scrollTop += optionBounds.bottom - listBounds.bottom;
    }
  }, [activeId, query]);

  return (
    <div lang="uz">
      <label htmlFor={inputId} className="sr-only">
        Saytdan qidiriş
      </label>
      <div className="flex items-center gap-3 px-4">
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
          placeholder="Viza, apostil, stipendiya"
          autoFocus={autoFocus}
          autoComplete="off"
          className="h-14 min-w-0 flex-1 appearance-none border-0 bg-transparent px-0 text-base text-ink shadow-none outline-none ring-0 placeholder:text-ink-3 focus:outline-none focus-visible:outline-none"
        />
        {trailing}
      </div>

      <div aria-live="polite" className="border-t border-line">
        {query.trim() === "" ? (
          <div className="px-4 py-5">
            <p className="text-sm text-ink-3">
              Davlat, universitet, stipendiya yoki atamani qidiring.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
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
          </div>
        ) : ranked.length === 0 ? (
          <div className="px-4 py-5 text-sm text-ink-2">
            <p>“{query}” böyiça natija topilmadi. Boşqa söz bilan qidiring.</p>
            <Link
              href="/countries"
              onClick={() => onNavigate?.()}
              className="mt-3 inline-flex min-h-11 items-center text-accent underline underline-offset-3"
            >
              Davlat qöllanmalarini köring
            </Link>
          </div>
        ) : (
          <>
            <p className="px-4 pt-3 pb-1 text-sm text-ink-3">
              {ranked.length} ta natija
            </p>
            <div
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Qidiruv natijalari"
              className="max-h-[min(24rem,50dvh)] overflow-y-auto"
            >
              {groups.map((group, groupPosition) => {
                const start = groupStarts[groupPosition] ?? 0;
                return (
                  <div key={group.label} role="group" aria-label={group.label}>
                    <p className="px-4 pt-3 pb-1 text-sm font-medium text-ink">
                      {group.label}
                    </p>
                    {group.results.map(({ doc }, groupIndex) => {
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
                            href={doc.url}
                            tabIndex={-1}
                            onClick={() => onNavigate?.()}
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
                                <Highlighted text={doc.title} tokens={tokens} />
                              </span>
                              <span lang="uz" className="text-sm text-ink-3">
                                {typeLabels[doc.type]}
                              </span>
                            </span>
                            <span className="mt-1 block text-sm leading-relaxed text-ink-2">
                              <Highlighted
                                text={excerpt(doc, tokens)}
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
