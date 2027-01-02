import type { GrammarTag } from "@/data/types";
import RichText from "@/components/ui/RichText";
import GrammarCard from "./GrammarCard";

type LineTextProps = {
  text: string;
  grammar: GrammarTag;
  /** Language of the lesson, e.g. "tr" */
  languageCode: string;
};

// The words of a dialog line. Words in [square brackets] open the grammar card at the same position.
export default function LineText({ text, grammar, languageCode }: LineTextProps) {
  // Splitting on the brackets puts the marked words at the odd positions
  const parts = text.split(/\[(.+?)\]/);
  const points = grammar.points ?? [];
  if ((parts.length - 1) / 2 !== points.length) {
    throw new Error(`"${text}" needs one pair of [brackets] for each of its ${points.length} grammar points`);
  }

  return (
    <>
      {parts.map((part, index) => {
        const words = <RichText text={part} strongClassName="font-semibold" />;
        if (index % 2 === 0) return <span key={index}>{words}</span>;

        const point = points[(index - 1) / 2];
        return (
          <GrammarCard
            key={index}
            words={words}
            level={point.level ?? grammar.level}
            point={point}
            languageCode={languageCode}
          />
        );
      })}
    </>
  );
}
