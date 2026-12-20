"use client";

export function PrintGuide({ label = "Print qilish" }: { label?: string }) {
  return <button type="button" className="os-print-guide os-btn px-4 py-2 bg-ink text-canvas print:hidden" onClick={() => window.print()}>{label}</button>;
}
