import type { ReactNode } from "react";

type FooterProps = {
  children: ReactNode;
};

// Each page sets its own footer text, as on the old site
export default function Footer({ children }: FooterProps) {
  return (
    <footer className="p-4.5 text-center text-[0.8rem] tracking-wider text-muted">
      {children}
    </footer>
  );
}
