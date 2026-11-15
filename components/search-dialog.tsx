"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { SearchPanel } from "@/components/search-panel";
import { SEARCH_OPEN_EVENT } from "@/lib/search-events";
import type { SearchDoc } from "@/lib/search";
import { btnSecondarySmall } from "@/lib/styles";

const iconProps = { size: 18, weight: "regular" as const };

type SearchResources = { Panel: typeof SearchPanel; index: SearchDoc[] };

// Share in-flight work and keep successful resources across dialog mounts.
let searchResources: Promise<SearchResources> | undefined;
function loadSearchResources() {
  searchResources ??= Promise.all([
    import("@/components/search-panel"),
    fetch("/search-index.json").then(async (response) => {
      if (!response.ok) throw new Error("Search index unavailable");
      return (await response.json()) as SearchDoc[];
    }),
  ])
    .then(([module, index]) => ({ Panel: module.SearchPanel, index }))
    .catch((error: unknown) => {
      searchResources = undefined;
      throw error;
    });
  return searchResources;
}

export function OpenSearchButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(SEARCH_OPEN_EVENT));
      }}
    >
      {children}
    </button>
  );
}

export function SearchDialog({ onOpen }: { onOpen?: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [resources, setResources] = useState<SearchResources | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [modKey, setModKey] = useState("⌘");
  const titleId = useId();
  const inputId = useId();
  const dialogId = useId();

  useEffect(() => {
    if (!open || resources) return;
    let active = true;
    loadSearchResources().then(
      (loaded) => {
        if (active) setResources(loaded);
      },
      () => {
        if (active) setLoadFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [open, resources, attempt]);

  const openDialog = () => {
    onOpen?.();
    setLoadFailed(false);
    setAttempt((value) => value + 1);
    setOpen(true);
  };

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setModKey("Ctrl");
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpen?.();
        setLoadFailed(false);
        setAttempt((value) => value + 1);
        setOpen(true);
      }
    };
    const onCustomOpen = () => {
      onOpen?.();
      setLoadFailed(false);
      setAttempt((value) => value + 1);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(SEARCH_OPEN_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(SEARCH_OPEN_EVENT, onCustomOpen);
    };
  }, [onOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", onBackdropClick);
    return () => dialog.removeEventListener("click", onBackdropClick);
  }, []);

  const Panel = resources?.Panel;
  const closeButton = (
    <button
      lang="uz"
      type="button"
      onClick={() => setOpen(false)}
      aria-label="Qidiruvni yopiş"
      className="flex size-11 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors duration-200 ease-out hover:bg-hover hover:text-ink"
    >
      <XIcon {...iconProps} aria-hidden="true" />
    </button>
  );

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label="Qidiriş"
        className={`${btnSecondarySmall} font-normal`}
      >
        <MagnifyingGlassIcon {...iconProps} aria-hidden="true" />
        <span className="hidden sm:inline">Qidiriş</span>
        <kbd className="hidden border border-line px-1.5 py-0.5 font-sans text-[13px] font-normal text-ink-3 xl:inline">
          {modKey}K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="os-search-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
      >
        <h2 id={titleId} className="sr-only">
          Qidiriş
        </h2>
        {open && Panel && resources ? (
          <Panel
            index={resources.index}
            autoFocus
            inputId={inputId}
            onNavigate={() => setOpen(false)}
            leading={
              <MagnifyingGlassIcon
                size={20}
                weight="regular"
                aria-hidden="true"
                className="shrink-0 text-ink-3"
              />
            }
            trailing={closeButton}
          />
        ) : open ? (
          <div lang="uz" className="flex items-center gap-3 p-4">
            <div className="flex-1">
              {loadFailed ? (
                <>
                  <p role="alert">Qidiruv yuklanmadi. Qayta urinib köring.</p>
                  <button
                    type="button"
                    className={`${btnSecondarySmall} mt-3`}
                    onClick={() => {
                      setLoadFailed(false);
                      setAttempt((value) => value + 1);
                    }}
                  >
                    Qayta uriniş
                  </button>
                </>
              ) : (
                <p role="status">Qidiruv yuklanmoqda…</p>
              )}
            </div>
            {closeButton}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
