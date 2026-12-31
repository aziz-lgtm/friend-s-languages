import { languages } from "./languages";

export type NavLink = {
  href: string;
  label: string;
};

// Links in the site menu: Home, then one per language
export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  ...languages.map((language) => ({
    href: `/${language.slug}`,
    label: `${language.name} Lessons`,
  })),
];
