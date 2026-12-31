import type { Language } from "@/data/types";
import SkillCard from "./SkillCard";

type SkillGridProps = {
  language: Language;
};

// The four skill cards: four across, two across on a phone.
// Plain 1fr columns (not Tailwind's grid-cols-4) let a column grow to fit a long word
// such as "Pronunciation" on narrow screens, instead of letting it overflow the card.
export default function SkillGrid({ language }: SkillGridProps) {
  return (
    <div className="grid grid-cols-[repeat(2,1fr)] gap-3 sm:grid-cols-[repeat(4,1fr)]">
      {language.skills.map((skill) => (
        <SkillCard key={skill.slug} skill={skill} href={`/${language.slug}/tips/${skill.slug}`} />
      ))}
    </div>
  );
}
