"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import type { FlagSpec } from "@/lib/content";
import { CountryFlag } from "./country-flag";

const storageKey = "openstudent:recent-country";
const readingOffset = /^#read-at-(\d+)$/;

export function RecordCountryVisit({ guidePath }: { guidePath: string }) {
  useEffect(() => {
    const resume = window.location.hash.match(readingOffset);
    if (resume) {
      window.scrollTo({ top: Number(resume[1]), behavior: "instant" });
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }

    // Store the path relative to /countries/ so older country-only bookmarks still work.
    const guide = guidePath.slice("/countries/".length);
    let offset = window.scrollY;
    let timer: number | undefined;

    function save() {
      window.clearTimeout(timer);
      timer = undefined;
      try {
        const pixels = Math.max(0, Math.round(offset));
        window.localStorage.setItem(storageKey, pixels ? `${guide}#read-at-${pixels}` : guide);
      } catch {
        // Reading works without browser storage.
      }
    }

    function onScroll() {
      offset = window.scrollY;
      if (timer === undefined) timer = window.setTimeout(save, 150);
    }

    function flush() {
      if (timer !== undefined) save();
    }

    save();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [guidePath]);

  return null;
}

function readRecentCountry() {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

type CountryShortcut = { slug: string; name: string; flag?: FlagSpec; sections: string[] };

export function CountryShortcuts({ countries }: { countries: CountryShortcut[] }) {
  const saved = useSyncExternalStore(subscribe, readRecentCountry, () => null);
  const [guide, offset] = (saved ?? "").split("#");
  const [countrySlug] = guide.split("/");
  const recent = countries.find((country) => country.slug === countrySlug);
  const validPage = recent && (
    guide === recent.slug || recent.sections.some((section) => guide === `${recent.slug}/${section}`)
  );
  const resumeHash = offset && readingOffset.test(`#${offset}`) ? `#${offset}` : "";
  const shortcuts = recent ? [recent] : countries;

  return (
    <nav className="home-destinations" aria-label="Davlat qöllanmalari">
      {shortcuts.map(({ slug, name, flag }) => (
        <Link
          key={slug}
          href={validPage ? `/countries/${guide}${resumeHash}` : `/countries/${slug}`}
          scroll={validPage && resumeHash ? false : undefined}
          aria-label={recent ? undefined : `${name} qöllanmasi`}
        >
          <CountryFlag flag={flag} name={name} size={16} />
          {recent ? `${name} · Davom eting` : name}
        </Link>
      ))}
    </nav>
  );
}
