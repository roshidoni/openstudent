"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SearchDialog } from "@/components/search-dialog";
import { Wordmark } from "@/components/wordmark";
import type { NavItem } from "@/lib/site";
import { btnSecondarySmall, wrap } from "@/lib/styles";

const iconProps = { size: 18, weight: "regular" as const };

export function SiteHeader({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      if (desktop.matches) closeMenu();
    };
    onResize();
    desktop.addEventListener("change", onResize);

    const background = Array.from(
      document.querySelectorAll<HTMLElement>(
        "body > main, body > footer, body > a[href='#main-content']",
      ),
    ).map((element) => ({ element, inert: element.inert }));
    background.forEach(({ element }) => {
      element.inert = true;
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        menuButtonRef.current?.focus();
      }
      if (event.key !== "Tab") return;
      const controls = Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>("a[href], button") ??
          [],
      ).filter(
        (element) =>
          element.getClientRects().length > 0 && !element.closest("[inert]"),
      );
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKeyDown);
      background.forEach(({ element, inert }) => {
        element.inert = inert;
      });
    };
  }, [menuOpen, closeMenu]);

  return (
    <header
      ref={headerRef}
      data-menu-open={menuOpen}
      className="site-header relative z-40"
    >
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <Link href="/" className="shrink-0">
          <Wordmark />
        </Link>

        <nav
          aria-label="Asosiy menyu"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ease-out ${
                  active
                    ? "bg-accent-wash text-accent"
                    : "text-ink-2 hover:bg-hover hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SearchDialog onOpen={closeMenu} />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Menyuni yopiş" : "Menyuni oçiş"}
            className={`${btnSecondarySmall} size-10 px-0 lg:hidden`}
          >
            {menuOpen ? (
              <XIcon {...iconProps} aria-hidden="true" />
            ) : (
              <ListIcon {...iconProps} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className={`os-mobile-nav lg:hidden ${menuOpen ? "is-open" : ""}`}>
        <div className="os-mobile-nav-panel">
          <nav
            id="mobile-nav"
            aria-label="Asosiy menyu"
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className="border-t border-line bg-canvas px-6 py-3"
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      tabIndex={menuOpen ? undefined : -1}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                        active
                          ? "bg-accent-wash text-accent"
                          : "text-ink-2 hover:bg-hover hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/contribute"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? undefined : -1}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 hover:bg-hover hover:text-accent"
                >
                  Hissa qöşiş
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
