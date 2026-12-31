"use client";

import { useLessonCount } from "@/lib/lesson-count";
import { lessonContent } from "./content";

type LessonCounterProps = {
  /** localStorage key for this lesson's count */
  counterKey: string;
  /** Title in the lesson's language, e.g. "Bu dersi kaç kez çalıştım?" */
  title: string;
};

// A prayer-bead style counter for how many times the lesson has been studied: +1, Undo and Reset
export default function LessonCounter({ counterKey, title }: LessonCounterProps) {
  const [count, setCount] = useLessonCount(counterKey);

  return (
    <div className="px-4 pt-5 pb-8.5 text-center">
      <p className="font-semibold text-lang-dark">{title}</p>
      <p lang="en" className="mt-0.5 mb-4.5 text-[0.88rem] text-soft-text">
        {lessonContent.counterHint}
      </p>
      <div className="mx-auto w-55 rounded-[72px_72px_96px_96px] border-3 border-[#c9a24b] bg-(image:--lang-counter) px-6 pt-6 pb-7.5 shadow-[0_14px_30px_var(--shadow-page-far)]">
        <output
          aria-live="polite"
          className="block rounded-[10px] bg-[#dfe6cf] px-3.5 py-2 text-right font-mono text-[2.5rem] leading-[1.15] font-semibold text-[#1d2a16] shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]"
        >
          {count}
        </output>
        <button
          type="button"
          aria-label={lessonContent.addOne}
          onClick={() => setCount(count + 1)}
          className="mt-5.5 size-28 cursor-pointer touch-manipulation rounded-[50%] border-4 border-[#c9a24b] bg-[#fbeed0] text-[1.9rem] font-bold text-(--lang-counter-ink) shadow-[0_7px_0_#7a5a1e] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white active:translate-y-1.25 active:shadow-[0_2px_0_#7a5a1e]"
        >
          +1
        </button>
        <div lang="en" className="mt-5.5 flex justify-center gap-2.5">
          {[
            { label: lessonContent.undo, onClick: () => setCount(Math.max(0, count - 1)) },
            {
              label: lessonContent.reset,
              onClick: () => {
                if (window.confirm(lessonContent.resetConfirm)) setCount(0);
              },
            },
          ].map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className="cursor-pointer touch-manipulation rounded-full border border-[rgba(255,253,249,0.6)] bg-[rgba(0,0,0,0.2)] px-4 py-2 text-[0.82rem] leading-[normal] font-medium text-[#fffdf9] hover:bg-[rgba(0,0,0,0.35)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
