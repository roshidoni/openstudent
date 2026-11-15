"use client";

import Link from "next/link";
import { OpenSearchButton } from "@/components/search-dialog";
import { btnPrimary, btnSecondary } from "@/lib/styles";

export default function Error({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-start px-6 py-24 lg:px-12">
      <p className="text-sm font-medium text-ink-2">Xato</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Sahifa yuklanmadi
      </h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
        Qayta urinib köring yoki boş sahifani oçing.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className={btnPrimary}>
          Qayta uriniş
        </button>
        <Link href="/" className={btnSecondary}>
          Boş sahifa
        </Link>
        <OpenSearchButton className={btnSecondary}>Qidiriş</OpenSearchButton>
      </div>
    </div>
  );
}
