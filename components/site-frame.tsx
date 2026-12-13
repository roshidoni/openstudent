"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteFrame({ header, children, footer }: {
  header: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const showNavigation = pathname !== "/start" && !pathname.startsWith("/start/");
  return (
    <>
      {showNavigation && header}
      <main id="main-content" lang="uz" className="flex-1">{children}</main>
      {showNavigation && footer}
    </>
  );
}
