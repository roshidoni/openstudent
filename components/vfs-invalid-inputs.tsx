"use client";

import { Popover } from "@base-ui/react/popover";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { textLink } from "@/lib/styles";

const VFS_LATVIA_UZB = "https://visa.vfsglobal.com/uzb/en/lva/";

type ExampleId = "tashkent" | "washington";

type Example = {
  switchLabel: string;
  showing: string;
  country: string;
  centre3: string;
  centre4: string;
  idleHint: string;
  countryTitle: string;
  countryDetail: string;
  centre3Title: string;
  centre3Detail: string;
  centre4Title: string;
  centre4Detail: string;
};

const EXAMPLES: Record<ExampleId, Example> = {
  tashkent: {
    switchLabel: "Asl Vaşington misolini körsatiş",
    showing: "Toşkentdan Latviyaga topşirilgan ariza",
    country: "LVA",
    centre3: "TAS",
    centre4: "TASH",
    idleHint: "Qisqartma nimani anglatişini biliş uçun LVA, TAS yoki TASH ustiga siçqonçani olib boring yoki bosing.",
    countryTitle: "LVA — davlat kodi",
    countryDetail:
      "Siz topşirgan davlatning uç harfli kodi. LVA — Latviya. Kuzatiş sahifasida buni yozmang.",
    centre3Title: "TAS — çekdagi markaz kodi",
    centre3Detail:
      "Viza markazining uç harfli kodi. TAS — Toşkent, çekda şunday yoziladi.",
    centre4Title: "TASH — kuzatiş uçun markaz kodi",
    centre4Detail:
      "Kuzatiş sahifasi söraydigan 4 harfli köriniş. Odatda bu şahar nomining birinçi tört harfi: Tashkent — TASH.",
  },
  washington: {
    switchLabel: "Toşkent misoliga qaytiş",
    showing: "Asl xabar: Vaşingtondan Avstriyaga topşirilgan ariza",
    country: "AUT",
    centre3: "WAS",
    centre4: "WASH",
    idleHint: "Qisqartma nimani anglatişini biliş uçun AUT, WAS yoki WASH ustiga siçqonçani olib boring yoki bosing.",
    countryTitle: "AUT — davlat kodi",
    countryDetail:
      "Siz topşirgan davlatning uç harfli kodi. AUT — Avstriya. Kuzatiş sahifasida buni yozmang.",
    centre3Title: "WAS — çekdagi markaz kodi",
    centre3Detail:
      "Viza markazining uç harfli kodi. WAS — Vaşington, çekda şunday yoziladi.",
    centre4Title: "WASH — kuzatiş uçun markaz kodi",
    centre4Detail:
      "Kuzatiş sahifasi söraydigan 4 harfli köriniş. Washington — WASH. Tashkent — TASH bilan bir xil qoida.",
  },
};

const DIGITS_HINT = {
  title: "Raqamlarni özgartirmang",
  detail:
    "Bu qismlarni boşidagi nollari bilan birga aynan köçiring. Faqat davlat kodi va markaz qisqartmasi özgaradi.",
};

const DIGIT_PARTS: Part[] = ["123456", "0001", "01"].map((code, index, digits) => ({
  id: code,
  code,
  tone: "keep",
  ...DIGITS_HINT,
  align: index === digits.length - 1 ? "end" : "center",
}));

export function VfsInvalidInputs() {
  const [exampleId, setExampleId] = useState<ExampleId>("tashkent");
  const example = EXAMPLES[exampleId];

  return (
    <aside
      lang="uz"
      className="not-prose my-6 rounded-lg border border-line-strong bg-canvas p-4 sm:p-5"
      aria-labelledby="vfs-invalid-inputs-title"
    >
      <p
        id="vfs-invalid-inputs-title"
        className="mb-1 text-sm font-medium text-ink"
      >
        Raqam qanday özgaradi
      </p>
      <p className="max-w-prose text-[0.95rem] leading-relaxed text-ink-2">
        Belgilangan kod ustiga siçqonçani olib boring yoki bosing. Çekdagi
        raqam borayotgan davlat kodi bilan, keyin 3 harfli markaz kodi bilan
        boşlanadi. Kuzatiş sahifasi esa davlat kodisiz va 4 harfli markaz
        kodi bilan yozilişini kutadi.
      </p>

      <p className="mt-4 text-sm text-ink-2">
        {example.showing}.{" "}
        <button
          type="button"
          className={`${textLink} text-sm`}
          onClick={() =>
            setExampleId(exampleId === "tashkent" ? "washington" : "tashkent")
          }
        >
          {example.switchLabel}
        </button>
      </p>

      <div className="mt-4 space-y-4">
        <ReferenceRow
          label="Çekda"
          parts={[
            {
              id: "country",
              code: example.country,
              tone: "drop",
              title: example.countryTitle,
              detail: example.countryDetail,
              align: "start",
            },
            {
              id: "centre3",
              code: example.centre3,
              tone: "change",
              title: example.centre3Title,
              detail: example.centre3Detail,
              align: "center",
            },
            ...DIGIT_PARTS,
          ]}
        />
        <ReferenceRow
          label="Şuni yozing"
          parts={[
            {
              id: "centre4",
              code: example.centre4,
              tone: "change",
              title: example.centre4Title,
              detail: example.centre4Detail,
              align: "start",
            },
            ...DIGIT_PARTS,
          ]}
        />
      </div>

      <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-2">
        {example.idleHint}
      </p>

      <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-2">
        Özbekistondan Latviyaga topşirilgan arizalar uçun möljallangan VFS
        saytidan foydalaning. VFS ning boşqa sahifalari xuddi şunday
        körinadi, lekin baribir Invalid inputs xatosini beradi. Familiya
        arizadagi bilan bir xil bölişi kerak.
      </p>
      <p className="mt-3">
        <a
          href={VFS_LATVIA_UZB}
          className={`${textLink} inline-flex items-center gap-1`}
          rel="noreferrer"
        >
          Özbekiston uçun Latviya VFS saytini oçiş
          <ArrowSquareOutIcon size={14} weight="regular" aria-hidden="true" />
        </a>
      </p>
    </aside>
  );
}

type Align = "start" | "center" | "end";
type Tone = "drop" | "change" | "keep";

type Part = {
  id: string;
  code: string;
  tone: Tone;
  title: string;
  detail: string;
  align: Align;
};

function ReferenceRow({ label, parts }: { label: string; parts: Part[] }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-ink">{label}</p>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
        {parts.map((part, index) => (
          <span key={part.id} className="inline-flex items-center gap-1">
            {index > 0 ? (
              <span className="font-mono text-ink-3" aria-hidden="true">
                /
              </span>
            ) : null}
            <HintChip part={part} />
          </span>
        ))}
      </div>
    </div>
  );
}

function HintChip({ part }: { part: Part }) {
  const toneClass =
    part.tone === "drop"
      ? "bg-canvas text-ink-3 line-through decoration-ink-3 shadow-[inset_0_0_0_1px_var(--os-line-strong)]"
      : part.tone === "change"
        ? "bg-canvas text-ink shadow-[inset_0_0_0_1px_var(--os-accent-line)]"
        : "bg-canvas text-ink shadow-[inset_0_0_0_1px_var(--os-line)]";

  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={0}
        closeDelay={120}
        className={`rounded-lg px-2 py-1 font-mono text-sm font-medium underline decoration-dotted decoration-ink-3 underline-offset-4 ${toneClass}`}
      >
        {part.code}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align={part.align}
          sideOffset={4}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup className="w-[min(14rem,calc(100vw-1.5rem))] rounded-lg bg-ink px-3 py-2 text-left text-sm leading-relaxed text-canvas shadow-lg">
            <Popover.Title className="font-medium">{part.title}</Popover.Title>
            <Popover.Description className="mt-1 text-canvas/80">
              {part.detail}
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
