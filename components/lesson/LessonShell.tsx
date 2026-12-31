import type { ReactNode } from "react";
import Footer from "@/components/ui/Footer";
import TilePattern from "./TilePattern";

type LessonShellProps = {
  children: ReactNode;
  footer: ReactNode;
  /** Language of the lesson, e.g. "tr". English parts inside are marked lang="en". */
  languageCode: string;
};

// A lesson is one card on the tile pattern, with its footer inside the card
export default function LessonShell({ children, footer, languageCode }: LessonShellProps) {
  return (
    <>
      <TilePattern />
      <main className="relative z-1 mt-12 mb-20 w-full px-4">
        <article
          lang={languageCode}
          className="mx-auto max-w-page overflow-clip rounded-[18px] border border-card-border bg-card leading-[1.85] shadow-page transition-colors duration-250"
        >
          {children}
          <Footer>{footer}</Footer>
        </article>
      </main>
    </>
  );
}
