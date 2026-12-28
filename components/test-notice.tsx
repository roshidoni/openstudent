import { Flask } from "@phosphor-icons/react/ssr";
import { siteConfig } from "@/lib/site";

export function TestNotice({ className }: { className?: string }) {
  return (
    <div
      lang="en"
      role="note"
      className={`flex gap-3 rounded-xl border border-dashed border-experience-line bg-experience-wash px-4 py-3 text-sm leading-relaxed text-experience-ink ${className ?? ""}`}
    >
      <Flask size={18} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0" />
      <p>
        <span className="font-medium">Test content.</span> This page is made
        up to preview how {siteConfig.name} works with several countries. None of
        it is real information.
      </p>
    </div>
  );
}
