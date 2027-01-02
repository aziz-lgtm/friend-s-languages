import type { Line, Speaker } from "@/data/types";
import GrammarTag from "./GrammarTag";
import LineText from "./LineText";
import WordByWord from "./WordByWord";

type DialogLineProps = {
  line: Line;
  speaker: Speaker;
  /** Language of the lesson, e.g. "tr" */
  languageCode: string;
};

// One line of the dialog: avatar, then a bubble with the name, the line, its English and its grammar tag.
// The learner (Yusuf) speaks from the right.
export default function DialogLine({ line, speaker, languageCode }: DialogLineProps) {
  const fromRight = speaker.learner === true;

  return (
    <li
      className={`flex max-w-[88%] items-start gap-3 max-sm:max-w-full max-sm:gap-2 ${fromRight ? "flex-row-reverse self-end" : ""}`}
    >
      <span
        aria-hidden="true"
        // Each speaker's colour comes from the data
        style={{ backgroundColor: speaker.color, color: speaker.textColor ?? "#fffdf9" }}
        className="flex size-9.5 flex-none items-center justify-center rounded-full text-[0.95rem] font-semibold leading-none max-sm:size-8 max-sm:text-[0.85rem]"
      >
        {speaker.initial}
      </span>
      <div
        className={`min-w-0 border px-4.5 pt-3 pb-3.5 leading-[1.7] wrap-break-word max-sm:px-3.5 max-sm:pt-2.5 max-sm:pb-3 ${
          fromRight
            ? "rounded-[16px_4px_16px_16px] border-bubble-me-border bg-bubble-me"
            : "rounded-[4px_16px_16px_16px] border-card-border bg-soft"
        }`}
      >
        <span className="mb-0.5 block text-[0.8rem] font-semibold leading-normal text-lang-dark">{speaker.name}</span>
        <div>
          <LineText text={line.text} grammar={line.grammar} languageCode={languageCode} />
        </div>
        <div lang="en" className="mt-1.5 text-[0.88rem] leading-[1.6] text-soft-text in-data-[english=hidden]:hidden">
          {line.translation}
        </div>
        <GrammarTag grammar={line.grammar} />
        {line.words && <WordByWord words={line.words} text={line.text} languageCode={languageCode} />}
      </div>
    </li>
  );
}
