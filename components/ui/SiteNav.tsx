"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/navigation";
import ThemeToggle from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape closes the open menu
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <nav
      aria-label="Main"
      className="relative z-10 mx-auto flex w-full max-w-page flex-wrap items-center gap-6 px-4 pt-6"
    >
      <Link href="/" className="mr-auto text-[1.05rem] font-semibold text-ink">
        Koe
      </Link>

      {/* Below 1280px the links collapse into a floating menu, as on the old site */}
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen((open) => !open)}
        className="fixed top-3 right-(--menu-right) z-10 inline-flex size-[2.1rem] cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-card-border bg-card text-[1.1rem] text-ink shadow-float xl:hidden"
      >
        ☰
      </button>

      <div
        id="site-menu"
        className={`${menuOpen ? "flex" : "hidden"} fixed top-(--menu-top) right-(--menu-right) z-10 flex-col items-start gap-4 rounded-xl border border-card-border bg-card px-[1.2rem] py-4 shadow-menu xl:static xl:ml-auto xl:flex xl:flex-row xl:items-center xl:gap-6 xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
      >
        {navLinks.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={active ? "page" : undefined}
              className={`border-b-2 py-[0.3rem] text-[0.9rem] transition-colors ${
                active
                  ? "border-accent text-accent-text"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </div>
    </nav>
  );
}
