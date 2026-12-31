export type NavLink = {
  href: string;
  label: string;
};

// Links in the site menu. Each new language adds one.
export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/turkish", label: "Turkish Lessons" },
];
