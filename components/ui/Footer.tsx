import type { ReactNode } from "react";

type FooterProps = {
  children: ReactNode;
};

// Each page sets its own footer text, as on the old site
export default function Footer({ children }: FooterProps) {
  return (
    <footer className="p-[18px] text-center text-[0.8rem] tracking-[0.05em] text-muted">
      {children}
    </footer>
  );
}
