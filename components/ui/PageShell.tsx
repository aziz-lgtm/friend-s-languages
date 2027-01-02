import type { ReactNode } from "react";
import Footer from "./Footer";

type PageShellProps = {
  children: ReactNode;
  /** Back button, kept in view at the top left while scrolling */
  back?: ReactNode;
  /** Footer text; each page sets its own, as on the old site */
  footer: ReactNode;
};

// The 820px page column with the footer under it, shared by every page
export default function PageShell({ children, back, footer }: PageShellProps) {
  return (
    <>
      <main className="mx-auto mt-6 mb-20 w-full max-w-page px-4">
        {back && <div className="pointer-events-none sticky top-3 z-2 flex">{back}</div>}
        {children}
      </main>
      <Footer>{footer}</Footer>
    </>
  );
}
