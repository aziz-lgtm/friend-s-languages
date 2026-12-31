"use client";

import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const next: Theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (e.g. private mode): the theme still changes for this visit
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="inline-flex size-[2.1rem] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-card-border bg-card p-0 text-base leading-none transition duration-300 hover:rotate-[15deg] hover:border-accent"
    >
      {/* Both icons are rendered; CSS shows the right one, so there is no flash or hydration mismatch */}
      <span aria-hidden="true" className="dark:hidden">
        🌙
      </span>
      <span aria-hidden="true" className="hidden dark:inline">
        ☀️
      </span>
    </button>
  );
}
