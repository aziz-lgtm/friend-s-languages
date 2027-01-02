import type { Word } from "@/data/types";
import { lessonContent } from "./content";

type WordByWordProps = {
  words: Word[];
  /** The line the words come from */
  text: string;
  /** Language of the lesson, e.g. "tr" */
  languageCode: string;
};

// The line taken apart: every word with its meaning, and under it the stem and endings it is built from.
// It opens inside the bubble, so the line stays in view. <details> does that without JavaScript.
export default function WordByWord({ words, text, languageCode }: WordByWordProps) {
  // The words must follow the line, so a typo or a later change to the line stops the build
  const plainText = text.replace(/\*\*|[[\]]/g, "");
  let position = 0;
  for (const { word } of words) {
    const found = plainText.indexOf(word, position);
    if (found === -1) throw new Error(`"${word}" is missing or out of order in "${plainText}"`);
    position = found + word.length;
  }

  return (
    <details lang="en" className="group mt-2 text-[0.88rem] leading-[1.6]">
      <summary className="-ml-2 flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-full px-2 py-1 text-[0.8rem] font-medium text-lang-dark transition-colors duration-200 hover:bg-lang-soft focus-visible:outline-3 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="transition-transform duration-200 group-open:rotate-90">
          ▸
        </span>
        {lessonContent.wordByWord}
      </summary>
      <ul className="mt-1.5 flex flex-col gap-2.5">
        {words.map(({ word, meaning, parts, note }, index) => (
          <li key={index}>
            <b lang={languageCode} className="font-semibold">
              {word}
            </b>{" "}
            – {meaning}
            {parts && (
              <ul className="mt-0.5 ml-1 border-l-2 border-card-border pl-3 text-soft-text">
                {parts.map((part, partIndex) => (
                  <li key={partIndex}>
                    <span lang={languageCode} className="font-medium whitespace-nowrap text-lang-dark">
                      {part.form}
                    </span>{" "}
                    ({part.meaning})
                  </li>
                ))}
              </ul>
            )}
            {note && <p className="mt-0.5 ml-1 pl-3.5 text-[0.82rem] text-muted">{note}</p>}
          </li>
        ))}
      </ul>
    </details>
  );
}
