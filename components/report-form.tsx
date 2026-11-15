"use client";

import { useActionState } from "react";
import { usePathname } from "next/navigation";
import { submitReport } from "@/app/actions/report";
import { initialReportState } from "@/lib/report";
import { btnPrimary } from "@/lib/styles";

const fieldClass =
  "w-full rounded-lg border border-line-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-3 aria-invalid:border-error focus-visible:border-accent";

const formCopy = {
  report: {
    lang: "uz",
    title: "Eskirgan maʼlumot topdingizmi?",
    introduction: "Qaysi maʼlumot özgarganini yozing. Rasmiy manba havolasini ham qöşişingiz mumkin.",
    page: "Sahifa",
    issue: "Nimani tuzatiş kerak?",
    placeholder: "Qaysi narx, muddat yoki talab özgargan?",
    source: "Rasmiy manba",
    sourceHelp: "Ixtiyoriy. Davlat idorasi, universitet yoki stipendiya sahifasi.",
    sending: "Yuborilmoqda…",
    send: "Xabarni yuboriş",
    success: "Rahmat. Xabaringizni körib çiqamiz.",
  },
  contribution: {
    lang: "uz",
    title: "Xabar yuboriş",
    introduction: "Tuzatiş, savol yoki tajribangizni yozing. Rasmiy manba havolasini ham qöşişingiz mumkin.",
    page: "Mavzu yoki sahifa",
    issue: "Xabaringiz",
    placeholder: "Qaysi maʼlumotni tuzatiş kerak yoki qanday tajribangiz bor?",
    source: "Rasmiy manba",
    sourceHelp: "Ixtiyoriy. Davlat idorasi, universitet yoki stipendiya sahifasi.",
    sending: "Yuborilmoqda...",
    send: "Xabarni yuboriş",
    success: "Rahmat. Xabaringizni körib çiqamiz.",
  },
};

export function ReportForm({ pageTitle, purpose = "report" }: {
  pageTitle: string;
  purpose?: "report" | "contribution";
}) {
  const copy = formCopy[purpose];
  const pathname = usePathname();
  const [state, formAction, pending] = useActionState(
    submitReport,
    initialReportState,
  );

  if (state.ok) {
    return (
      <div lang={copy.lang} className="not-prose print:hidden mt-16 border-t border-line pt-8">
        <p className="text-sm leading-relaxed text-ink" role="status">
          {copy.success}
        </p>
      </div>
    );
  }

  return (
    <div lang={copy.lang} className="not-prose print:hidden mt-16 border-t border-line pt-8">
      <h2 className="text-lg font-medium text-ink">{copy.title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-2">
        {copy.introduction}
      </p>

      <form action={formAction} className="mt-6 max-w-xl space-y-5">
        <input type="hidden" name="path" value={pathname} />
        <div aria-hidden="true" className="hidden">
          <label htmlFor="report-website">Veb-sayt</label>
          <input
            id="report-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="report-page" className="text-sm font-medium text-ink">
            {copy.page}
          </label>
          <input
            id="report-page"
            name="page"
            type="text"
            required
            defaultValue={pageTitle}
            className={`h-12 ${fieldClass}`}
            aria-invalid={state.errors?.page ? true : undefined}
            aria-describedby={state.errors?.page ? "report-page-error" : undefined}
          />
          {state.errors?.page ? (
            <p id="report-page-error" className="text-sm text-error">
              {state.errors.page}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="report-issue" className="text-sm font-medium text-ink">
            {copy.issue}
          </label>
          <textarea
            id="report-issue"
            name="issue"
            required
            rows={4}
            placeholder={copy.placeholder}
            className={`min-h-28 py-3 ${fieldClass}`}
            aria-invalid={state.errors?.issue ? true : undefined}
            aria-describedby={state.errors?.issue ? "report-issue-error" : undefined}
          />
          {state.errors?.issue ? (
            <p id="report-issue-error" className="text-sm text-error">
              {state.errors.issue}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="report-source" className="text-sm font-medium text-ink">
            {copy.source}
          </label>
          <input
            id="report-source"
            name="source"
            type="url"
            inputMode="url"
            placeholder="https://"
            className={`h-12 ${fieldClass}`}
            aria-invalid={state.errors?.source ? true : undefined}
            aria-describedby={
              state.errors?.source ? "report-source-error" : "report-source-help"
            }
          />
          <p id="report-source-help" className="text-sm text-ink-3">
            {copy.sourceHelp}
          </p>
          {state.errors?.source ? (
            <p id="report-source-error" className="text-sm text-error">
              {state.errors.source}
            </p>
          ) : null}
        </div>

        {state.message ? (
          <p className="text-sm text-error" role="status">
            {state.message}
          </p>
        ) : null}

        <button type="submit" className={btnPrimary} disabled={pending}>
          {pending ? copy.sending : copy.send}
        </button>
      </form>
    </div>
  );
}
