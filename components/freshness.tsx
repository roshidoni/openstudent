import { CaretDown, Clock } from "@phosphor-icons/react/ssr";
import { ReportForm } from "@/components/report-form";
import type { SourceLink } from "@/lib/content";
import { Sources } from "@/components/sources";

const reviewDateFormat = new Intl.DateTimeFormat("uz-Latn", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function LastReviewed({ date }: { date?: string }) {
  if (!date) return null;
  const parsed = Date.parse(date + " UTC");
  const label = Number.isNaN(parsed) ? date : reviewDateFormat.format(parsed);
  return (
    <span
      lang="uz"
      className="inline-flex items-center gap-1.5 text-sm text-ink-3"
    >
      <Clock size={14} weight="regular" aria-hidden="true" />
      Tekşirilgan sana: {label}
    </span>
  );
}

export function ReportOutdated({ pageTitle }: { pageTitle: string }) {
  return <ReportForm key={pageTitle} pageTitle={pageTitle} />;
}

export function GuideFreshness({
  lastReviewed,
  sources,
}: {
  lastReviewed?: string;
  sources?: SourceLink[];
}) {
  if (!lastReviewed && !sources?.length) return null;
  return (
    <div className="flex flex-wrap items-start gap-x-4 has-[details]:[&>span]:min-h-11">
      <LastReviewed date={lastReviewed} />
      {sources && sources.length > 0 ? (
        <details className="group min-w-0 flex-[1_1_11rem] text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer list-none select-none items-center gap-2 rounded-md text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
            Sahifa manbalari ({sources.length})
            <CaretDown
              size={14}
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <Sources links={sources} title="Sahifada foydalanilgan manbalar" />
        </details>
      ) : null}
    </div>
  );
}
