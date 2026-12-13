"use client";

import { useLayoutEffect, useRef, type MouseEvent } from "react";

type Handoff = {
  hash: string;
  positions: Map<string, DOMRect>;
  heading: HTMLElement;
  rect: DOMRect;
  artwork?: DOMRect;
};

/** Move the same answer between its choice and its place above the next question. */
export function useHandoff(hash: string) {
  const panel = useRef<HTMLElement>(null);
  const pending = useRef<Handoff | null>(null);

  function capture(event: MouseEvent<HTMLElement>) {
    pending.current = null;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const link = (event.target as Element).closest("a[href^='#']");
    const root = panel.current;
    const title = root?.querySelector("h1");
    if (!link || !root || !title) return;
    const next = new URL(link.getAttribute("href")!, location.href).hash;
    if (next === location.hash) return;
    const positions = new Map<string, DOMRect>();
    root.querySelectorAll<HTMLElement>("[data-answer]").forEach(el => {
      positions.set(el.dataset.answer!, el.getBoundingClientRect());
    });
    const copy = document.createElement("span");
    copy.textContent = title.textContent;
    const style = getComputedStyle(title);
    Object.assign(copy.style, {
      font: style.font, letterSpacing: style.letterSpacing, lineHeight: style.lineHeight,
      textWrap: style.textWrap, color: style.color, overflowWrap: style.overflowWrap,
    });
    pending.current = {
      hash: next, positions, heading: copy, rect: title.getBoundingClientRect(),
      artwork: root.querySelector("[data-pulse-art]")?.getBoundingClientRect(),
    };
  }

  useLayoutEffect(() => {
    const from = pending.current;
    pending.current = null;
    const root = panel.current;
    if (!root || !from || from.hash !== hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations: Animation[] = [];
    const ease = "cubic-bezier(.2,.8,.2,1)";
    const art = root.querySelector("[data-pulse-art]");
    if (art && from.artwork) {
      const to = art.getBoundingClientRect();
      // On phones the artwork changes size as well as position between scenes.
      const dx = from.artwork.x - to.x;
      const dy = from.artwork.y - to.y;
      const scale = to.width ? from.artwork.width / to.width : 1;
      if (dx || dy || scale !== 1) {
        animations.push(art.animate([
          { transformOrigin: "top left", transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          { transformOrigin: "top left", transform: "none" },
        ], { duration: 540, easing: ease }));
      }
    }
    root.querySelectorAll<HTMLElement>("[data-answer]").forEach(el => {
      const old = from.positions.get(el.dataset.answer!);
      if (!old) return;
      const to = el.getBoundingClientRect();
      if (!to.width || !old.width) return;
      animations.push(el.animate([
        { transformOrigin: "left center", transform: `translate(${old.x - to.x}px, ${old.y + old.height / 2 - to.y - to.height / 2}px) scale(${old.width / to.width})` },
        { transformOrigin: "left center", transform: "none" },
      ], { duration: 540, easing: ease }));
    });

    // Keep only the departing headline on screen while the next one comes into place.
    const ghost = from.heading;
    ghost.setAttribute("aria-hidden", "true");
    const box = root.getBoundingClientRect();
    Object.assign(ghost.style, {
      position: "absolute", pointerEvents: "none", left: `${from.rect.left - box.left}px`,
      top: `${from.rect.top - box.top}px`, width: `${from.rect.width}px`, zIndex: "2",
    });
    root.appendChild(ghost);
    const exit = ghost.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(-22px)" }], { duration: 150, fill: "forwards" });
    exit.onfinish = () => ghost.remove();
    animations.push(exit);
    const title = root.querySelector("h1");
    if (title && !title.querySelector("[data-answer]")) animations.push(title.animate([
      { opacity: 0, transform: "translateY(25px)", clipPath: "inset(0 0 90% 0)" },
      { opacity: 1, transform: "none", clipPath: "inset(0)" },
    ], { duration: 420, delay: 95, fill: "backwards", easing: ease }));
    return () => { animations.forEach(animation => animation.cancel()); ghost.remove(); };
  }, [hash]);

  return { panel, capture };
}
