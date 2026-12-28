export const wrap = "mx-auto w-full max-w-6xl px-6 lg:px-12";

const btnBase =
  "os-btn inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg align-middle font-medium";

export const btnPrimary = `${btnBase} os-btn-primary h-11 bg-ink px-5 text-sm text-canvas hover:bg-ink/85`;

export const btnSecondary = `${btnBase} os-btn-secondary h-11 border border-line-strong bg-canvas px-5 text-sm text-ink hover:bg-hover`;

/** Compact secondary button for toolbars and the site header. */
export const btnSecondarySmall = `${btnBase} os-btn-secondary h-10 border border-line-strong bg-canvas px-3 text-sm text-ink-2 hover:bg-hover hover:text-ink`;

/** Small pill-height control for suggestions and in-page jump links. */
export const chip = `${btnBase} os-btn-secondary h-8 border border-line bg-canvas px-3 text-sm font-normal text-ink-2 hover:bg-hover hover:text-ink`;

export const textLink =
  "font-medium text-accent underline underline-offset-3 [text-decoration-thickness:1px] hover:[text-decoration-thickness:2px]";

/** Bordered surface for linked cards. */
export const cardLink =
  "os-lift group block rounded-xl border border-line bg-canvas transition-colors duration-200 ease-out hover:border-line-strong hover:bg-hover";
