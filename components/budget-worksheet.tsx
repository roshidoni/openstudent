"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { btnSecondarySmall, textLink } from "@/lib/styles";

const costs = [
  {
    key: "tuition",
    label: "Öqiş tölovi",
    hint: "Tanlagan davringizda kontraktga qança tölaysiz?",
  },
  {
    key: "rent",
    label: "Turar joy, oyiga",
    hint: "Yotoqxona yoki ijara. Depozitni pastda kiriting.",
  },
  {
    key: "living",
    label: "Kundalik sarf, oyiga",
    hint: "Oziq-ovqat, transport va boşqa oylik xarajatlar.",
  },
  {
    key: "documents",
    label: "Hujjatlar va viza",
    hint: "Tarjima, tasdiq, ariza va viza tölovlari jami.",
  },
  {
    key: "insurance",
    label: "Suğurta",
    hint: "Tanlagan davringiz uçun suğurta narxi.",
  },
  { key: "travel", label: "Safar", hint: "Çipta va yöl xarajatlari jami." },
  {
    key: "other",
    label: "Boşqa xarajatlar",
    hint: "Masalan, bank xizmati yoki kerakli buyumlar.",
  },
  {
    key: "deposit",
    label: "Turar joy depoziti",
    hint: "Qaytariş şarti va muddatini şartnomadan tekşiring.",
  },
] as const;

type CostKey = (typeof costs)[number]["key"];
type Values = Record<CostKey | "months", string>;
const emptyValues: Values = {
  months: "",
  tuition: "",
  rent: "",
  living: "",
  documents: "",
  insurance: "",
  travel: "",
  other: "",
  deposit: "",
};
const currencies = ["EUR", "PLN", "MYR", "USD", "UZS"];
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

const numberFormat = new Intl.NumberFormat("uz-Latn", {
  maximumFractionDigits: 2,
});

const amountFormatHint =
  "Summani 1200 yoki 1\u00a0200,50 şaklida kiriting.";
const amountError =
  "0 dan 1\u00a0000\u00a0000\u00a0000 gaça summa kiriting. Mingliklarni böş joy bilan ajratiş mumkin. Kasr qismida köpi bilan ikki raqam yozing.";
const amountPattern =
  /^(?:(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d{0,2})?|[.,]\d{1,2})$/;

function parseAmount(raw: string) {
  const value = raw.trim();
  if (value === "") return 0;
  if (!amountPattern.test(value)) return NaN;
  const amount = Number(value.replace(/[ \u00a0\u202f]/g, "").replace(",", "."));
  return amount <= 1_000_000_000 ? amount : NaN;
}

function money(value: number, currency: string) {
  // Keep the separators consistent with the inputs even when locale data varies.
  const formatted = numberFormat
    .formatToParts(value)
    .map((part) => {
      if (part.type === "group") return "\u00a0";
      if (part.type === "decimal") return ",";
      return part.value;
    })
    .join("");
  return `${formatted} ${currency}`;
}

function calculateBudget(values: Values) {
  const amounts = Object.fromEntries(
    costs.map(({ key }) => [key, parseAmount(values[key])]),
  ) as Record<CostKey, number>;
  const duration = values.months.trim();
  const months = Number(duration);
  const invalidCosts = costs
    .filter(({ key }) => Number.isNaN(amounts[key]))
    .map(({ key }) => key);
  const invalidMonths =
    duration !== "" && (!/^\d+$/.test(duration) || months < 1 || months > 120);
  const needsMonths =
    duration === "" && (amounts.rent > 0 || amounts.living > 0);
  let monthError: string | undefined;
  if (invalidMonths)
    monthError = "Oylar sonini butun son bilan yozing (1–120).";
  else if (needsMonths)
    monthError = "Oylik xarajatlarni hisoblaş uçun oylar sonini ham kiriting.";
  const monthlyTotal = (amounts.rent + amounts.living) * months;
  const oneOff =
    amounts.tuition +
    amounts.documents +
    amounts.insurance +
    amounts.travel +
    amounts.other;
  return {
    amounts,
    months,
    monthlyTotal,
    oneOff,
    hasError: !!monthError || invalidCosts.length > 0,
    invalidCosts,
    monthError,
    hasInput: costs.some(({ key }) => values[key].trim() !== ""),
    total: oneOff + monthlyTotal,
    deposit: amounts.deposit,
  };
}

type Budget = ReturnType<typeof calculateBudget>;

function budgetText(values: Values, budget: Budget, currency: string) {
  return [
    "Öqiş xarajatlari — mening hisobim",
    `Valyuta: ${currency}. Oylar soni: ${budget.months || "kiritilmagan"}.`,
    ...costs.map(
      ({ key, label }) =>
        `${label}: ${values[key].trim() === "" ? "kiritilmagan" : money(budget.amounts[key], currency)}`,
    ),
    `Tanlangan davr uçun ijara va kundalik xarajatlar: ${money(budget.monthlyTotal, currency)}`,
    `Depozitsiz jami: ${money(budget.total, currency)}`,
    `Depozit bilan jami: ${money(budget.total + budget.deposit, currency)}`,
    "Böş kataklar 0 deb hisoblandi. Bu özingiz kiritgan narxlar asosidagi taxminiy hisob.",
  ].join("\n");
}

function BudgetSummary({
  budget,
  currency,
}: {
  budget: Budget;
  currency: string;
}) {
  if (budget.hasError)
    return (
      <p className="text-sm text-ink-2">
        Hisoblaş uçun kataklardagi xatolarni tuzating.
      </p>
    );
  if (!budget.hasInput)
    return (
      <p className="text-sm text-ink-2">
        Summalarni kiriting. Jami şu yerda körinadi.
      </p>
    );
  const rows = [
    { label: `Oylik sarf × ${budget.months} oy`, amount: budget.monthlyTotal },
    { label: "Öqiş va bir martalik xarajatlar", amount: budget.oneOff },
    { label: "Depozitsiz jami", amount: budget.total },
  ];
  return (
    <dl className="grid gap-3 text-sm">
      {rows.map((row) => (
        <div className="flex flex-wrap justify-between gap-2" key={row.label}>
          <dt>{row.label}</dt>
          <dd>{money(row.amount, currency)}</dd>
        </div>
      ))}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-2 text-base font-medium">
        <dt>Depozit bilan jami</dt>
        <dd className="text-2xl tracking-tight">
          {money(budget.total + budget.deposit, currency)}
        </dd>
      </div>
    </dl>
  );
}

const copyMessages = {
  idle: "",
  copied: "Natija nusxalandi.",
  failed: "Nusxalab bölmadi. Natijani belgilab, özingiz nusxalang.",
};

export function BudgetWorksheet() {
  const id = useId();
  // Avoid accepting edits before this browser-only worksheet can calculate them.
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [currency, setCurrency] = useState("EUR");
  const [values, setValues] = useState<Values>(emptyValues);
  const [copyResult, setCopyResult] = useState<{
    text: string;
    status: "copied" | "failed";
  } | null>(null);
  const budget = calculateBudget(values);
  const canCopy = budget.hasInput && !budget.hasError;
  const text = canCopy ? budgetText(values, budget, currency) : "";
  const copyStatus = copyResult?.text === text ? copyResult.status : "idle";

  function update(key: keyof Values, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function copyBudget() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyResult({ text, status: "copied" });
    } catch {
      setCopyResult({ text, status: "failed" });
    }
  }

  return (
    <div className="not-prose my-8 border border-line bg-canvas p-5 sm:p-7">
      <noscript>
        <p className="mb-4 text-sm">
          Avtomatik hisob uçun JavaScript kerak. Qölda hisoblaş: öqiş tölovi +
          (turar joy + kundalik sarf) × oy soni + hujjatlar + suğurta + safar +
          boşqa xarajatlar + depozit.
        </p>
      </noscript>
      <form
        aria-label="Öqiş xarajatlarini hisoblaş"
        onSubmit={(event) => event.preventDefault()}
      >
        <fieldset disabled={!ready}>
          <legend className="sr-only">Xarajatlar jadvali</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${id}-currency`}
                className="block text-sm font-medium"
              >
                Valyuta
              </label>
              <select
                id={`${id}-currency`}
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
                aria-describedby={`${id}-currency-note`}
                className="mt-2 min-h-11 w-full border border-line-strong bg-canvas px-3 text-base"
              >
                {currencies.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor={`${id}-months`}
                className="block text-sm font-medium"
              >
                Oylar soni
              </label>
              <input
                id={`${id}-months`}
                type="text"
                inputMode="numeric"
                value={values.months}
                onChange={(event) => update("months", event.target.value)}
                placeholder="Masalan, 12"
                aria-invalid={!!budget.monthError || undefined}
                aria-describedby={`${id}-months-error`}
                className="mt-2 min-h-11 w-full border border-line-strong bg-canvas px-3 text-base"
              />
              <p
                id={`${id}-months-error`}
                aria-live="polite"
                className="text-sm text-error not-empty:mt-1.5"
              >
                {budget.monthError}
              </p>
            </div>
          </div>
          <p
            id={`${id}-currency-note`}
            className="mt-3 text-sm leading-relaxed text-ink-2"
          >
            Barça narxlarni bitta valyutada kiriting. Boşqa valyutani tanlasangiz,
            kiritgan raqamlaringiz özgarmaydi.
          </p>
          <p id={`${id}-amount-format`} className="mt-4 text-sm text-ink-2">
            {amountFormatHint}
          </p>
          <div className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {costs.map(({ key, label, hint }) => {
              const invalid = budget.invalidCosts.includes(key);
              const showMonthLink =
                budget.monthError &&
                (key === "rent" || key === "living") &&
                budget.amounts[key] > 0;
              return (
                <div key={key}>
                  <label
                    htmlFor={`${id}-${key}`}
                    className="block text-sm font-medium"
                  >
                    {label}{" "}
                    <span className="font-normal text-ink-3">({currency})</span>
                  </label>
                  <input
                    id={`${id}-${key}`}
                    type="text"
                    inputMode="decimal"
                    value={values[key]}
                    onChange={(event) => update(key, event.target.value)}
                    placeholder="0"
                    aria-invalid={invalid || undefined}
                    aria-describedby={[
                      `${id}-${key}-hint`,
                      `${id}-amount-format`,
                      `${id}-${key}-error`,
                      showMonthLink && `${id}-${key}-months`,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    className="mt-2 min-h-11 w-full border border-line-strong bg-canvas px-3 text-base"
                  />
                  <p
                    id={`${id}-${key}-error`}
                    aria-live="polite"
                    className="text-sm text-error not-empty:mt-1.5"
                  >
                    {invalid ? amountError : null}
                  </p>
                  <p
                    id={`${id}-${key}-hint`}
                    className="mt-1.5 text-sm leading-relaxed text-ink-2"
                  >
                    {hint}
                  </p>
                  {showMonthLink ? (
                    <a
                      id={`${id}-${key}-months`}
                      href={`#${id}-months`}
                      className={`mt-1 inline-flex min-h-8 items-center text-sm ${textLink}`}
                    >
                      {values.months.trim() === "" ? "Oylar sonini kiriting" : "Oylar sonini tuzating"}
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div
            className="mt-7 bg-wash p-5"
            aria-live="polite"
            aria-atomic="true"
          >
            <BudgetSummary budget={budget} currency={currency} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-2">
            Böş kataklar 0 deb hisoblanadi. Biror narxni hali bilmasangiz, jami
            xarajat keyin oşişi mumkin. Sahifani yangilasangiz, kiritgan
            summalaringiz öçadi.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={!canCopy}
              onClick={copyBudget}
              className={btnSecondarySmall}
            >
              {copyStatus === "copied" ? "Nusxalandi" : "Natijani nusxalaş"}
            </button>
            <button
              type="button"
              disabled={!budget.hasInput && values.months === ""}
              onClick={() => {
                setValues(emptyValues);
                setCopyResult(null);
              }}
              className={btnSecondarySmall}
            >
              Tozalaş
            </button>
          </div>
          <p className="mt-2 text-sm text-ink-2" role="status">
            {copyMessages[copyStatus]}
          </p>
        </fieldset>
      </form>
    </div>
  );
}
