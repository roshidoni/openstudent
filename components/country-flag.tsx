import type { CSSProperties } from "react";
import type { FlagSpec } from "@/lib/content";

/** Decorative flag from country frontmatter. Falls back to the country's initial. */
export function CountryFlag({
  flag,
  name,
  size = 24,
  className,
}: {
  flag?: FlagSpec;
  name: string;
  size?: number;
  className?: string;
}) {
  const style: CSSProperties = {
    width: Math.round(size * 0.94),
    height: Math.round(size * 0.7),
  };
  let artwork;
  if (flag && "image" in flag) {
    artwork = (
      <span
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${flag.image})` }}
      />
    );
  } else if (flag?.colors.length) {
    artwork = (
      <span className={`absolute inset-0 flex ${flag.direction === "vertical" ? "flex-row" : "flex-col"}`}>
        {flag.colors.map((color, index) => (
          <span key={`${color}-${index}`} className="flex-1" style={{ backgroundColor: color }} />
        ))}
      </span>
    );
  } else {
    artwork = (
      <span
        className="absolute inset-0 grid place-items-center bg-wash font-medium text-ink-2"
        style={{ fontSize: Math.max(9, Math.round(size * 0.42)) }}
      >
        {name.replace(/^\[TEST\]\s*/, "").charAt(0)}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={style}
      className={`relative inline-block shrink-0 overflow-hidden rounded-[3px] align-middle ${className ?? ""}`}
    >
      {artwork}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] border border-black/15" />
    </span>
  );
}
