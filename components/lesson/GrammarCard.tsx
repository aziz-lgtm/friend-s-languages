import { useId, type ReactNode } from "react";
import type { CefrLevel, GrammarPoint } from "@/data/types";
import RichText from "@/components/ui/RichText";
import { lessonContent } from "./content";

type GrammarCardProps = {
  /** The words in the line that open the card */
  words: ReactNode;
  level: CefrLevel;
  point: GrammarPoint;
  /** Language of the lesson, e.g. "tr" */
  languageCode: string;
};

// An invisible joiner after the hyphen keeps an ending such as -du on one line
const keepEndings = (text: string) => text.replace(/\B-/g, "-\u2060");

// Underlined words in a dialog line, and the grammar card they open.
// The browser's own popover opens and closes it (also on Escape or a tap outside), so it needs no JavaScript.
// The card sits at the bottom of a phone screen, and next to the words on wider screens.
export default function GrammarCard({ words, level, point, languageCode }: GrammarCardProps) {
  const id = useId();

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className="cursor-pointer rounded-sm text-left underline decoration-lang decoration-dotted decoration-2 underline-offset-4 transition-colors duration-200 hover:bg-lang-soft hover:text-lang-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {words}
      </button>
      <div
        id={id}
        popover="auto"
        lang="en"
        className="inset-x-4 top-auto bottom-4 mx-auto max-h-[75vh] w-auto max-w-110 overflow-y-auto rounded-[14px] border border-gold bg-card px-5 pt-4 pb-5 text-[0.9rem] leading-[1.6] text-ink shadow-menu sm:supports-[position-area:bottom]:inset-auto sm:supports-[position-area:bottom]:mx-0 sm:supports-[position-area:bottom]:my-2 sm:supports-[position-area:bottom]:max-h-[calc(100%-1rem)] sm:supports-[position-area:bottom]:[position-area:bottom] sm:supports-[position-area:bottom]:[position-try:most-height_flip-block]"
      >
        <div className="flex items-start justify-between gap-3">
          <p lang={languageCode} className="text-[1.1rem] font-semibold text-lang-dark">
            {words}
          </p>
          <button
            type="button"
            popoverTarget={id}
            popoverTargetAction="hide"
            aria-label={lessonContent.close}
            className="-mt-1 -mr-2 size-9 flex-none cursor-pointer rounded-full text-[1.3rem] leading-none text-muted hover:bg-soft hover:text-ink focus-visible:outline-3 focus-visible:outline-gold"
          >
            ×
          </button>
        </div>
        <p className="font-medium">
          <b className="mr-1 font-semibold text-lang-dark">{level}</b> {keepEndings(point.title)}
        </p>
        <p className="mt-3 rounded-lg bg-soft px-3.5 py-2.5 text-soft-text">
          <span className="block text-[0.75rem] font-medium text-muted">{lessonContent.grammarBuild}</span>
          {keepEndings(point.build)}
        </p>
        <p className="mt-3">
          <RichText text={keepEndings(point.explanation)} strongLang={languageCode} strongClassName="font-semibold" />
        </p>
        <p className="mt-3 border-t border-card-border pt-2.5">
          <span className="block text-[0.75rem] font-medium text-muted">{lessonContent.grammarExample}</span>
          <span lang={languageCode}>
            <RichText text={point.example.text} strongClassName="font-semibold text-lang-dark" />
          </span>
          <span className="block text-[0.85rem] text-soft-text">{point.example.translation}</span>
        </p>
      </div>
    </>
  );
}
