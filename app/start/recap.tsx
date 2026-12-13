"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import type { StartContent } from "./start-content";
import { CountryFlag } from "@/components/country-flag";
import styles from "./recap.module.css";
import { useHandoff } from "./use-handoff";
import { wauBands } from "./wau-bulan";

type Props = Pick<StartContent, "countries" | "stages">;

// Preserve shared links from earlier versions of the milestones.
const firstStage = "universitetni-tanladim";
const previousStages: Record<string, string> = {
  "davlatni-tanladim": firstStage,
  "davlat-va-universitetni-tanladim": firstStage,
  dastur: firstStage,
  talablar: firstStage,
  hujjatlar: firstStage,
  ariza: firstStage,
  "qabul-xati": "arizamni-yubordim",
  viza: "qabul-xatini-oldim",
  safar: "vizani-oldim",
  "birinchi-hafta": "vizani-oldim",
  "maktabni-bitiryapman": firstStage,
  "magistraturaga-topşirmoqçiman": firstStage,
  "qabul-taklifini-oldim": "qabul-xatini-oldim",
  "jönaşga-tayyorman": "vizani-oldim",
};

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

function Bands({ variation, preview, reveal }: { variation: number; preview?: string; reveal: boolean }) {
  return <div className={styles.artwork} data-pulse-art="" aria-hidden="true" style={{ "--turn": `${variation * 4}deg` } as CSSProperties}>
    {reveal && <div className={styles.disc}>
      {wauBands.map((_, index) => <i key={index} style={{ "--i": index } as CSSProperties} />)}
    </div>}
    <div className={styles.sculpture} data-preview={preview}>
      <div className={styles.stack}>
        {wauBands.map(({ style, art }, index) =>
          <i key={index} style={{ "--i": index, ...style } as CSSProperties}>{art}</i>)}
      </div>
    </div>
  </div>;
}

export function Recap({ countries, stages }: Props) {
  const hash = useSyncExternalStore(subscribe, () => location.hash, () => "");
  const fragment = hash.slice(1);
  const params = new URLSearchParams(fragment);
  // Previously shared start cards use #karta/<stage>/<country>.
  const [part, value, slug] = fragment.split("/");
  const countrySlug = params.get("davlat") ?? (part === "karta" ? slug : part === "davlat" ? value : undefined);
  const country = countries.find(item => item.slug === countrySlug);
  const legacyStage = part === "karta" ? value : part;
  const stageId = params.get("bosqich") ?? new URLSearchParams(legacyStage).keys().next().value ?? "";
  const stage = stages.find(item => item.id === (previousStages[stageId] ?? stageId));
  const complete = !!(country && stage);
  const choosingCountry = !country;
  const chapter = complete ? 3 : country || stage ? 2 : 1;
  const [hover, setHover] = useState<string | null>(null);
  const { panel, capture } = useHandoff(hash);
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(hash);
  useEffect(() => {
    if (last.current !== hash) {
      last.current = hash;
      setHover(null);
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [hash]);

  // Keep the preview in place until the hash selects the same artwork.
  const artIndex = Math.max(0, stages.findIndex(item => item.id === (stage?.id ?? hover)));
  const motif = country?.slug ?? countries.find(item => item.slug === hover)?.slug;
  const choices = country
    ? stages.map(item => ({ key: item.id, label: item.label, flag: undefined }))
    : countries.map(item => ({ key: item.slug, label: item.name, flag: item.flag }));

  function href(nextCountry?: string, nextStage?: string) {
    const next = new URLSearchParams();
    if (nextCountry) next.set("davlat", nextCountry);
    if (nextStage) next.set("bosqich", nextStage);
    return "#" + next.toString();
  }
  const back = chapter === 3 ? href(country?.slug) : "#";
  const guide = complete ? country.guides[stage.id] : null;
  const title = guide?.heading ?? (choosingCountry ? "Qaysi davlatni tanladingiz?" : "Qayergaça yetib keldingiz?");
  if (!countries.length || !stages.length) return <Link href="/countries">Davlat qöllanmalari</Link>;

  return <section ref={panel} onClickCapture={capture} className={styles.player}
    style={complete ? { "--pitch": `${2 + stages.indexOf(stage) * 1.5}deg` } as CSSProperties : undefined}
    data-destination={complete ? country.slug : undefined} data-scene={chapter} aria-labelledby="recap-question">
    <div className={styles.shell}>
      <div className={styles.progress} role="img" aria-label={`3 qismdan ${chapter}-qism`}>
        {[1,2,3].map(n => <span key={n} data-filled={n <= chapter} />)}
        <i className={styles.playhead} style={{ transform: `scaleX(${chapter / 3})` }} />
      </div>
      <div className={styles.toolbar}>
        <span className={styles.counter}>{chapter} / 3</span>
        {chapter > 1 && <a href={back} aria-label="Oldingi qadam"><ArrowLeftIcon /></a>}
      </div>
      <div className={styles.spread}>
        <div className={styles.words} key={hash}>
          {(country || stage) && <p className={styles.context}>
            {country && <CountryFlag flag={country.flag} name={country.name} />}
            {country && <span data-answer={country.slug}>{country.name}</span>}
            {country && stage && <span className={styles.separator} aria-hidden="true">·</span>}
            {stage && <span data-answer={stage.id}>{stage.label}</span>}
          </p>}
          <h1 id="recap-question" ref={heading} tabIndex={-1}>{title}</h1>
          {complete && guide ?
            <Link href={guide.href} className={styles.read}><span>{guide.title}</span><ArrowRightIcon /></Link>
          : <ol className={styles.choices} data-milestones={!!country}
            onPointerLeave={() => setHover(null)}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHover(null); }}>
            {choices.map((item, index) => <li key={item.key}>
              <a href={country ? href(country.slug, item.key) : href(item.key, stage?.id)}
                onPointerMove={e => { if (e.pointerType === "mouse" && hover !== item.key) setHover(item.key); }}
                onFocus={() => setHover(item.key)}>
                {country
                  ? <span className={styles.number} aria-hidden="true">{index + 1}.</span>
                  : <CountryFlag flag={item.flag} name={item.label} size={40} className={styles.flag} />}
                <span data-answer={item.key}>{item.label}</span>
                <ArrowRightIcon aria-hidden="true" />
              </a>
            </li>)}
          </ol>}
        </div>
        <Bands variation={artIndex} preview={motif} reveal={complete} />
      </div>
    </div>
  </section>;
}
