import type { ReactNode } from "react";
import Footer from "./Footer";

type PageShellProps = {
  children: ReactNode;
  /** Footer text; each page sets its own, as on the old site */
  footer: ReactNode;
};

// The 820px page column with the footer under it, shared by every page
export default function PageShell({ children, footer }: PageShellProps) {
  return (
    <>
      <main className="mx-auto mt-6 mb-20 w-full max-w-page px-4">{children}</main>
      <Footer>{footer}</Footer>
    </>
  );
}
