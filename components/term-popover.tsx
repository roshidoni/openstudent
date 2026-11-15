"use client";

import { Popover } from "@base-ui/react/popover";
import { XIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import type { GlossaryTerm } from "@/lib/content";

/** Hover or focus opens on desktop; tap opens on touch screens. */
export function TermPopover({
  term,
  children,
}: {
  term: GlossaryTerm;
  children: ReactNode;
}) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={200}
        closeDelay={120}
        className="inline cursor-help rounded-[3px] bg-transparent p-0 text-left [font:inherit] text-inherit underline decoration-accent/50 decoration-dotted decoration-[1.5px] underline-offset-[5px] transition-colors duration-150 ease-out hover:bg-accent-wash hover:decoration-accent data-[popup-open]:bg-accent-wash data-[popup-open]:decoration-accent"
      >
        {children}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="top"
          sideOffset={8}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup
            lang="uz"
            className="relative w-[min(20rem,calc(100vw-1.5rem))] origin-(--transform-origin) rounded-xl border border-line-strong bg-canvas p-4 text-left shadow-[0_12px_32px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.06)] outline-none transition-[opacity,transform] duration-150 ease-out data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0"
          >
            <Popover.Close
              aria-label="Atama izohini yopiş"
              className="absolute right-1 top-1 flex size-11 items-center justify-center rounded-md text-ink-2 hover:bg-hover hover:text-ink"
            >
              <XIcon size={18} aria-hidden="true" />
            </Popover.Close>
            <Popover.Title
              lang="en"
              className="pr-9 text-base font-medium text-ink"
            >
              {term.term}
            </Popover.Title>
            {term.uz ? (
              <p className="mt-0.5 text-sm text-ink-3">
                Özbekça: <span lang="uz">{term.uz}</span>
              </p>
            ) : null}
            <Popover.Description className="mt-2 text-sm leading-relaxed text-ink-2">
              {term.definition}
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
