import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function Wordmark() {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap text-base font-semibold tracking-tight text-ink">
      <Image src="/icon.svg" width={24} height={24} alt="" />
      {siteConfig.name}
      <span className="-translate-y-0.5 -rotate-6 rounded-full bg-accent-soft px-1.5 py-0.5 text-xs leading-none tracking-normal text-accent">
        beta
      </span>
    </span>
  );
}
