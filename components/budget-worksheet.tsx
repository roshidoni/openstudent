"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { btnSecondarySmall } from "@/lib/styles";

const costs = [
  {
    key: "tuition",
    label: "Öqiş tölovi",
    hint: "Hisoblayotgan davringiz uçun jami kontrakt.",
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
    hint: "Hisoblayotgan davringiz uçun jami.",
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
const money = (value: number, currency: string) =>
  `${numberFormat.format(value)} ${currency}`;

function calculateBudget(values: Values) {
  const amount = (key: keyof Values) => Number(values[key] || 0);
  const months = amount("months");
  const invalidCosts = costs
    .filter(
      ({ key }) =>
        !Number.isFinite(amount(key)) ||
        amount(key) < 0 ||
        amount(key) > 1_000_000_000,
    )
    .map(({ key }) => key);
  const invalidMonths =
    values.months !== "" &&
    (!Number.isInteger(months) || months < 1 || months > 120);
  const needsMonths = (amount("rent") > 0 || amount("living") > 0) && !months;
  let error: string | undefined;
  if (invalidCosts.length)
    error = "Xarajatni 0 dan 1 000 000 000 gaça kiriting.";
  else if (invalidMonths)
    error = "Oy sonini 1 dan 120 gaça butun son bilan kiriting.";
  else if (needsMonths)
    error = "Oylik xarajatlarni hisoblaş uçun oy sonini ham kiriting.";
  const monthlyTotal = (amount("rent") + amount("living")) * months;
  const oneOff =
    amount("tuition") +
    amount("documents") +
    amount("insurance") +
    amount("travel") +
    amount("other");
  return {
    months,
    monthlyTotal,
    oneOff,
    error,
    invalidCosts,
    monthError: invalidMonths || needsMonths,
    hasInput: costs.some(({ key }) => values[key] !== ""),
    total: oneOff + monthlyTotal,
    deposit: amount("deposit"),
  };
}

type Budget = ReturnType<typeof calculateBudget>;

function budgetText(values: Values, budget: Budget, currency: string) {
  return [
    "Öqiş xarajatlari — mening hisobim",
    `Valyuta: ${currency}. Oy soni: ${budget.months || "kiritilmagan"}.`,
    ...costs.map(
      ({ key, label }) =>
        `${label}: ${values[key] === "" ? "kiritilmagan" : money(Number(values[key]), currency)}`,
    ),
    `Oylik xarajatlar jami: ${money(budget.monthlyTotal, currency)}`,
    `Depozitsiz jami: ${money(budget.total, currency)}`,
    `Depozit bilan jami: ${money(budget.total + budget.deposit, currency)}`,
    "Böş kataklar hisobda 0 deb olindi. Bu rasmiy narx yoki mablağ talabi emas.",
  ].join("\n");
}

function BudgetSummary({
  budget,
  currency,
  errorId,
}: {
  budget: Budget;
  currency: string;
  errorId: string;
}) {
  if (budget.error)
    return (
      <p id={errorId} className="text-sm text-error">
        {budget.error}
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
  copied: "Hisob nusxalandi. Uni öz qaydlaringizga joylaşingiz mumkin.",
  failed: "Nusxalanmadi. Natijani belgilang va qölda nusxalang.",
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
  const text = budgetText(values, budget, currency);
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
                Neça oyni hisoblaysiz?
              </label>
              <input
                id={`${id}-months`}
                type="number"
                inputMode="numeric"
                min="1"
                max="120"
                step="1"
                value={values.months}
                onChange={(event) => update("months", event.target.value)}
                placeholder="Masalan, 12"
                aria-invalid={budget.monthError || undefined}
                aria-describedby={budget.monthError ? `${id}-error` : undefined}
                className="mt-2 min-h-11 w-full border border-line-strong bg-canvas px-3 text-base"
              />
            </div>
          </div>
          <p
            id={`${id}-currency-note`}
            className="mt-3 text-sm leading-relaxed text-ink-2"
          >
            Barça summalarni bitta valyutada kiriting. Valyutani almaştiriş
            summalarni konvertatsiya qilmaydi.
          </p>
          <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {costs.map(({ key, label, hint }) => {
              const invalid = budget.invalidCosts.includes(key);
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
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="1000000000"
                    step="0.01"
                    value={values[key]}
                    onChange={(event) => update(key, event.target.value)}
                    placeholder="0"
                    aria-invalid={invalid || undefined}
                    aria-describedby={`${id}-${key}-hint${invalid ? ` ${id}-error` : ""}`}
                    className="mt-2 min-h-11 w-full border border-line-strong bg-canvas px-3 text-base"
                  />
                  <p
                    id={`${id}-${key}-hint`}
                    className="mt-1.5 text-sm leading-relaxed text-ink-2"
                  >
                    {hint}
                  </p>
                </div>
              );
            })}
          </div>
          <div
            className="mt-7 bg-wash p-5"
            aria-live="polite"
            aria-atomic="true"
          >
            <BudgetSummary
              budget={budget}
              currency={currency}
              errorId={`${id}-error`}
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-2">
            Böş kataklar hisobda 0 deb olinadi; bu xarajat yöq degani emas.
            Summalar şu sahifada qoladi va sahifa yangilansa öçadi.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={!budget.hasInput || !!budget.error}
              onClick={copyBudget}
              className={btnSecondarySmall}
            >
              {copyStatus === "copied" ? "Nusxalandi" : "Hisobni nusxalaş"}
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
