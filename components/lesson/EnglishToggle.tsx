"use client";

import { useState, type ReactNode } from "react";
import { lessonContent } from "./content";

type EnglishToggleProps = {
  /** Back button, left of the toggle */
  back: ReactNode;
  /** Shown above the button (the lesson note) */
  intro: ReactNode;
  /** Shown below the button (the story) */
  children: ReactNode;
};

// Sticky bar between the note and the story: the back button and "Hide English / Show English".
// English parts inside carry in-data-[english=hidden]:hidden, so hiding them is pure CSS.
export default function EnglishToggle({ back, intro, children }: EnglishToggleProps) {
  const [hidden, setHidden] = useState(false);

  return (
    // "contents" adds no box, so the button stays sticky through the whole lesson card
    <div data-english={hidden ? "hidden" : "shown"} className="contents">
      {intro}
      <div className="pointer-events-none sticky top-3 z-2 mx-8 mt-5.5 flex justify-center gap-2.5 max-sm:mx-4 max-sm:mt-5">
        {back}
        <button
          type="button"
          lang="en"
          onClick={() => setHidden((value) => !value)}
          className="pointer-events-auto cursor-pointer rounded-full border-[1.5px] border-gold bg-card px-5.5 py-2.25 text-[0.88rem] font-medium leading-[1.4] text-lang-dark transition-colors duration-200 hover:border-lang hover:bg-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {hidden ? lessonContent.showEnglish : lessonContent.hideEnglish}
        </button>
      </div>
      {children}
    </div>
  );
}
