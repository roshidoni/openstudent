"use client";

import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, LinkIcon, PrinterIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { FlagSpec } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { CountryFlag } from "@/components/country-flag";
import { Wordmark } from "@/components/wordmark";
import { cityName, DestinationPhoto, PhotoCredits } from "./destination-photo";
import styles from "./start.module.css";

type Stage = {
  id: string; label: string; heading: string; question: string;
  advice: ReactNode;
};
type Country = { slug: string; name: string; flag?: FlagSpec; guides: Record<string, { href: string; title: string }> };
type Props = { title: string; stages: Stage[]; countries: Country[] };

const desktopHover = "(min-width: 761px) and (any-hover: hover) and (any-pointer: fine)";

function subscribeToLocation(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

function openFragment(fragment: string, mode: "push" | "replace" | "back" = "push") {
  const url = new URL(window.location.href);
  url.hash = fragment;
  if (mode === "back" && window.history.state?.journeyParent === url.hash) {
    window.history.back();
    return;
  }
  const state = { ...window.history.state, journeyParent: mode === "push" ? window.location.hash : null };
  if (mode !== "push") window.history.replaceState(state, "", url);
  else window.history.pushState(state, "", url);
  window.dispatchEvent(new Event("hashchange"));
}

function CopyCardLink() {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const urlField = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (status === "manual") {
      urlField.current?.focus();
      urlField.current?.select();
    }
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div>
      <button onClick={copy}><LinkIcon aria-hidden="true" />
        <span aria-live="polite">{status === "copied" ? "Havola nusxalandi" : "Havolani nusxalaş"}</span>
      </button>
      {status === "manual" && <input className={styles.copyField} aria-label="Karta havolasi"
        ref={urlField} readOnly value={window.location.href} onFocus={(event) => event.target.select()} />}
    </div>
  );
}

function GuideLink({ country, stage }: { country: Country; stage: Stage }) {
  const guide = country.guides[stage.id];
  return (
    <Link className={styles.primary} href={guide.href}
      ref={(el) => { if (el) el.dataset.printUrl = el.href; }}>
      <span><small>Qöllanmada öqiş</small>{guide.title}</span>
      <ArrowRightIcon aria-hidden="true" />
    </Link>
  );
}

export function StartJourney({ title, stages, countries }: Props) {
  const hash = useSyncExternalStore(subscribeToLocation, () => window.location.hash, () => "");
  const [part, cardStage, ...slugs] = hash.slice(1).split("/");
  const isCard = part === "karta";
  const stage = stages.find((item) => encodeURIComponent(item.id) === (isCard ? cardStage : part));
  const country = isCard && slugs.length === 1 ? countries.find((item) => item.slug === slugs[0]) : undefined;
  const chapter = stage && country ? 3 : stage ? 2 : 1;
  const selectedCountry = countries.find((item) => part === "davlat" && item.slug === cardStage) ?? countries[0];
  const heading = useRef<HTMLHeadingElement>(null);
  const lastChapter = useRef(chapter);

  useEffect(() => {
    if (lastChapter.current === chapter) return;
    lastChapter.current = chapter;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [chapter]);

  function back() {
    if (chapter === 3 && stage && country) {
      const parent = window.history.state?.journeyParent;
      const stageHash = "#" + encodeURIComponent(stage.id);
      if (parent === stageHash || parent === "" || parent === "#savol" || parent === `#davlat/${country.slug}`) {
        window.history.back();
      } else {
        openFragment(`davlat/${country.slug}`, "replace");
      }
    } else openFragment("", "back");
  }

  function showCard(stageId: string, slug: string) {
    const reveal = () => openFragment(`karta/${stageId}/${slug}`);
    if (document.startViewTransition && !matchMedia(desktopHover).matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(reveal));
    } else {
      reveal();
    }
  }

  const firstSpace = title.indexOf(" ");
  return (
    <section className={styles.story} data-chapter={chapter} aria-labelledby="story-title">
      <div className={styles.frame}>
        <header className={styles.rail}>
          <Link href="/" aria-label={`${siteConfig.name} boş sahifasi`}><Wordmark /></Link>
          <Link className={styles.library} href="/countries" aria-label="Davlat qöllanmalari">Qöllanmalar <ArrowUpRightIcon aria-hidden="true" /></Link>
        </header>

        <div className={styles.scene} key={chapter}>
          {chapter > 1 && <div className={styles.wayfinding}>
            <button className={styles.back} onClick={back}><ArrowLeftIcon aria-hidden="true" /> Orqaga</button>
            <span>{chapter === 3 ? "Keyingi qadamingiz" : stage?.label}</span>
          </div>}

          {chapter === 1 && <div className={styles.opening}>
            <h1 id="story-title" ref={heading} tabIndex={-1}>
              {firstSpace === -1 ? title : <>{title.slice(0, firstSpace)}{" "}<em>{title.slice(firstSpace + 1)}</em></>}
            </h1>
            <fieldset className={styles.destinations}>
              <legend>Öqimoqçi bölgan davlatingizni tanlang</legend>
              <div className={styles.gallery}>
                {countries.map((item) => <label key={item.slug} className={styles.destination}>
                  <input type="radio" name="destination" value={item.slug} aria-label={item.name}
                    checked={selectedCountry?.slug === item.slug}
                    onChange={() => openFragment(`davlat/${item.slug}`, "replace")} />
                  <DestinationPhoto country={item} />
                  <span className={styles.caption}>
                    <span className={styles.indicator} aria-hidden="true"><CheckIcon weight="bold" /></span>
                    {item.name}
                    <span className={styles.city}>{cityName(item.slug)}</span>
                  </span>
                </label>)}
              </div>
            </fieldset>
            {selectedCountry && <div className={styles.stageSection}>
              <h2 id="stage-prompt">Hozir qaysi bosqiçdasiz?</h2>
              <div className={styles.choices} role="group" aria-labelledby="stage-prompt">
                {stages.map((item) => <button key={item.id} onClick={() => showCard(item.id, selectedCountry.slug)}>
                  {item.label}<ArrowRightIcon aria-hidden="true" />
                </button>)}
              </div>
              <Link className={styles.countryGuide} href={`/countries/${selectedCountry.slug}`}>
                <CountryFlag name={selectedCountry.name} flag={selectedCountry.flag} size={19} />
                {selectedCountry.name} qöllanmasi <ArrowUpRightIcon aria-hidden="true" />
              </Link>
            </div>}
            <noscript><a className="underline" href="/countries">Davlat qöllanmasini tanlang</a></noscript>
          </div>}

          {chapter === 2 && stage && <>
            <h1 id="story-title" ref={heading} tabIndex={-1}>{stage.question}</h1>
            <div className={styles.gallery} role="group" aria-labelledby="story-title">
              {countries.map((item) => <button type="button" className={styles.destination} key={item.slug}
                aria-label={item.name} onClick={() => showCard(stage.id, item.slug)}>
                <DestinationPhoto country={item} />
                <span className={styles.caption}>{item.name}<ArrowRightIcon /></span>
              </button>)}
            </div>
          </>}

          {chapter === 3 && stage && country && <div className={styles.result}>
            <div className={styles.message}>
              <p className={styles.context}>{stage.label} · {country.name}</p>
              <h1 id="story-title" ref={heading} tabIndex={-1}>{stage.heading}</h1>
              <div className={styles.advice}>{stage.advice}</div>
              <GuideLink country={country} stage={stage} />
            </div>
            <figure className={styles.resultPhoto}>
              <DestinationPhoto country={country} />
              <figcaption className={styles.caption}>{country.name}<span className={styles.city}>{cityName(country.slug)}</span></figcaption>
            </figure>
          </div>}
        </div>

        <footer className={styles.foot}>
          {chapter === 3 && <div className={styles.controls}>
            <CopyCardLink key={hash} />
            <button onClick={() => window.print()}><PrinterIcon aria-hidden="true" /> Print qilish</button>
          </div>}
          <PhotoCredits />
        </footer>
      </div>
    </section>
  );
}
