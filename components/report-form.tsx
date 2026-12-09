"use client";

import { createContext, useActionState, useContext, useId, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { ChatTeardropTextIcon, XIcon } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { submitReport } from "@/app/actions/report";
import { initialReportState, type ReportState } from "@/lib/report";
import { btnPrimary, textLink } from "@/lib/styles";

const fieldClass =
  "w-full rounded-lg border border-line-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-3 aria-invalid:border-error focus-visible:border-accent";
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

async function sendReport(
  previous: ReportState,
  formData: FormData,
): Promise<ReportState> {
  try {
    return await submitReport(previous, formData);
  } catch {
    return {
      ok: false,
      message:
        "Xabaringiz yetib borganini tekşira olmadik. Yozganlaringiz formada turibdi. Birozdan keyin qayta yuborib köring.",
    };
  }
}

const formCopy = {
  report: {
    lang: "uz",
    trigger: "Eskirgan maʼlumotni bildiriş",
    title: "Eskirgan maʼlumot topdingizmi?",
    introduction:
      "Qaysi maʼlumot özgarganini yozing. Rasmiy manba havolasini ham qöşişingiz mumkin.",
    page: "Sahifa",
    issue: "Nimani tuzatiş kerak?",
    placeholder: "Qaysi narx, muddat yoki talab özgargan?",
    source: "Rasmiy manba",
    sourceHelp:
      "Ixtiyoriy. Davlat idorasi, universitet yoki stipendiya sahifasi.",
    sending: "Yuborilmoqda…",
    send: "Xabarni yuboriş",
    success: "Rahmat. Xabaringizni körib çiqamiz.",
  },
  contribution: {
    lang: "uz",
    trigger: "Taklif yoki xabar yuboriş",
    title: "Xabar yuboriş",
    introduction:
      "Xatoni körsating, savol bering yoki tajribangizni aytib bering. Rasmiy manba havolasini ham qöşişingiz mumkin.",
    page: "Mavzu yoki sahifa",
    issue: "Xabaringiz",
    placeholder: "Bizga nima haqida yozmoqçisiz?",
    source: "Rasmiy manba",
    sourceHelp:
      "Ixtiyoriy. Davlat idorasi, universitet yoki stipendiya sahifasi.",
    sending: "Yuborilmoqda…",
    send: "Xabarni yuboriş",
    success: "Rahmat. Xabaringizni körib çiqamiz.",
  },
};

const ReportDialogContext = createContext<{
  dialogId: string;
  ready: boolean;
  openDialog: (event: MouseEvent<HTMLButtonElement>) => void;
} | null>(null);

export function ContributionMessageButton() {
  const dialog = useContext(ReportDialogContext);
  if (!dialog) throw new Error("ContributionMessageButton requires a ReportForm");
  return (
    <button
      type="button"
      className={`cursor-pointer text-start ${textLink}`}
      aria-haspopup="dialog"
      aria-controls={dialog.dialogId}
      disabled={!dialog.ready}
      onClick={dialog.openDialog}
    >
      {formCopy.contribution.trigger}
    </button>
  );
}

export function ReportForm({
  pageTitle,
  purpose = "report",
  children,
}: {
  pageTitle: string;
  purpose?: "report" | "contribution";
  children?: ReactNode;
}) {
  const copy = formCopy[purpose];
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const [sent, setSent] = useState(false);

  function openDialog(event: MouseEvent<HTMLButtonElement>) {
    triggerRef.current = event.currentTarget;
    setSent(false);
    dialogRef.current?.showModal();
  }

  return (
    <>
      {children && (
        <ReportDialogContext.Provider value={{ dialogId, ready, openDialog }}>
          {children}
        </ReportDialogContext.Provider>
      )}
      <div id={purpose === "contribution" ? "contribution-form" : undefined} lang={copy.lang} className="not-prose mt-8 scroll-mt-24 print:hidden">
        <button
          type="button"
          className="os-btn inline-flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-full bg-accent-wash py-2.5 pr-5 pl-4 text-start text-sm font-medium text-accent hover:bg-accent-soft active:bg-accent-line"
          aria-haspopup="dialog"
          aria-controls={dialogId}
          disabled={!ready}
          onClick={openDialog}
        >
          <ChatTeardropTextIcon size={20} weight="duotone" aria-hidden="true" className="shrink-0" />
          {copy.trigger}
        </button>
        <noscript>
          <p className="mt-4 text-sm leading-relaxed text-ink-2">
            Xabarni şu forma orqali yuboriş uçun brauzerda JavaScriptni yoqing.
          </p>
        </noscript>

        <dialog
          ref={dialogRef}
          id={dialogId}
          aria-labelledby={titleId}
          closedby="any"
          onClose={() => triggerRef.current?.focus({ preventScroll: true })}
          className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto overscroll-contain rounded-xl border border-line-strong bg-canvas text-ink backdrop:bg-scrim"
        >
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <h2 id={titleId} className="text-xl font-medium tracking-tight">
                {copy.title}
              </h2>
              <button
                type="button"
                aria-label="Yopiş"
                className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-lg text-ink-2 hover:bg-hover hover:text-ink"
                onClick={() => dialogRef.current?.close()}
              >
                <XIcon size={20} aria-hidden="true" />
              </button>
            </div>
            {sent ? (
              <p className="mt-2 text-sm text-ink" role="status">{copy.success}</p>
            ) : (
              <>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {copy.introduction}
                </p>
                <ReportFields pageTitle={pageTitle} copy={copy} onSent={() => setSent(true)} />
              </>
            )}
          </div>
        </dialog>
      </div>
    </>
  );
}

function ReportFields({
  pageTitle,
  copy,
  onSent,
}: {
  pageTitle: string;
  copy: (typeof formCopy)[keyof typeof formCopy];
  onSent: () => void;
}) {
  const pathname = usePathname();
  const [page, setPage] = useState(pageTitle);
  const [issue, setIssue] = useState("");
  const [source, setSource] = useState("");
  const [state, formAction, pending] = useActionState(
    async (previous: ReportState, formData: FormData) => {
      const result = await sendReport(previous, formData);
      if (result.ok) onSent();
      return result;
    },
    initialReportState,
  );

  return (
    <form action={formAction} className="mt-5">
      <fieldset disabled={pending} className="space-y-4">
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
          <label
            htmlFor="report-page"
            className="text-sm font-medium text-ink"
          >
            {copy.page}
          </label>
          <input
            id="report-page"
            name="page"
            type="text"
            required
            value={page}
            placeholder={pageTitle ? undefined : "Masalan, Polşada magistraturaga qabul"}
            onChange={(event) => setPage(event.target.value)}
            maxLength={200}
            className={`h-12 ${fieldClass}`}
            aria-invalid={state.errors?.page ? true : undefined}
            aria-describedby={
              state.errors?.page ? "report-page-error" : undefined
            }
          />
          {state.errors?.page ? (
            <p id="report-page-error" className="text-sm text-error">
              {state.errors.page}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="report-issue"
            className="text-sm font-medium text-ink"
          >
            {copy.issue}
          </label>
          <textarea
            id="report-issue"
            name="issue"
            required
            rows={4}
            value={issue}
            onChange={(event) => setIssue(event.target.value)}
            maxLength={2000}
            placeholder={copy.placeholder}
            className={`min-h-28 py-3 ${fieldClass}`}
            aria-invalid={state.errors?.issue ? true : undefined}
            aria-describedby={
              state.errors?.issue ? "report-issue-error" : undefined
            }
          />
          {state.errors?.issue ? (
            <p id="report-issue-error" className="text-sm text-error">
              {state.errors.issue}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="report-source"
            className="text-sm font-medium text-ink"
          >
            {copy.source}
          </label>
          <input
            id="report-source"
            name="source"
            type="url"
            inputMode="url"
            value={source}
            onChange={(event) => setSource(event.target.value)}
            maxLength={500}
            placeholder="https://"
            className={`h-12 ${fieldClass}`}
            aria-invalid={state.errors?.source ? true : undefined}
            aria-describedby={
              state.errors?.source
                ? "report-source-error"
                : "report-source-help"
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
      </fieldset>
    </form>
  );
}
