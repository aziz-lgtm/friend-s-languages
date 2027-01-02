// Same localStorage key as the old site, so a visitor's saved choice carries over
export const THEME_STORAGE_KEY = "koe-theme";

export type Theme = "light" | "dark";

// Runs in <head> before the first paint. It applies the saved theme, or the
// system setting when nothing is saved, so the page never flashes the wrong theme.
export const themeInitScript = `(function(){try{let t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
