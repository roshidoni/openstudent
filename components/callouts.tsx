import { ChatTeardropTextIcon, CompassIcon, SealCheckIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

function Callout({
  label,
  icon,
  children,
  className,
  labelClassName,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
  className: string;
  labelClassName: string;
}) {
  return (
    <aside
      className={`not-prose my-6 rounded-lg border p-4 text-base sm:text-lg leading-relaxed ${className}`}
    >
      <p
        lang="uz"
        className={`mb-2 flex items-center gap-1.5 text-sm font-medium ${labelClassName}`}
      >
        {icon}
        {label}
      </p>
      <div className="space-y-2 text-ink-2 [&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-3 [&_a]:[text-decoration-thickness:1px] [&_a]:hover:[text-decoration-thickness:2px] [&_strong]:text-ink [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </aside>
  );
}

const iconProps = { size: 16, weight: "duotone" as const };

export function Official({ children }: { children: ReactNode }) {
  return (
    <Callout
      label="Rasmiy maʼlumot"
      className="border-official-line bg-official-wash"
      labelClassName="text-official-ink"
      icon={<SealCheckIcon {...iconProps} aria-hidden="true" />}
    >
      {children}
    </Callout>
  );
}

export function Guidance({
  children,
  inline = false,
}: {
  children: ReactNode;
  inline?: boolean;
}) {
  if (inline) {
    return (
      <span>
        <strong>Maslahat. </strong>
        {children}
      </span>
    );
  }

  return (
    <Callout
      label="Maslahat"
      className="border-guidance-line bg-guidance-wash"
      labelClassName="text-guidance-ink"
      icon={<CompassIcon {...iconProps} aria-hidden="true" />}
    >
      {children}
    </Callout>
  );
}

export function Experience({ children }: { children: ReactNode }) {
  return (
    <Callout
      label="Talaba tajribasi"
      className="border-experience-line bg-experience-wash"
      labelClassName="text-experience-ink"
      icon={<ChatTeardropTextIcon {...iconProps} aria-hidden="true" />}
    >
      {children}
    </Callout>
  );
}
