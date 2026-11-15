"use client";

export function PrintGuide() {
  return <button type="button" className="os-print-guide os-btn px-4 py-2 bg-ink text-canvas print:hidden" onClick={() => window.print()}>Röyxatni çop etiş</button>;
}
