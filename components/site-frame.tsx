"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteFrame({ header, children }: {
  header: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const showHeader = pathname !== "/start" && !pathname.startsWith("/start/");
  return (
    <>
      {showHeader && header}
      <main id="main-content" lang="uz" className="flex-1">{children}</main>
    </>
  );
}
