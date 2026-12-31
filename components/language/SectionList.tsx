import type { Language } from "@/data/types";
import { languageContent } from "./content";
import SectionCard from "./SectionCard";

type SectionListProps = {
  language: Language;
};

// One numbered card per level, then the tips card. Built from the data, so a new level adds a card.
export default function SectionList({ language }: SectionListProps) {
  return (
    <>
      <div className="mt-6 grid gap-4">
        {language.levels.map((level, index) => (
          <SectionCard
            key={level.slug}
            href={`/${language.slug}/${level.slug}`}
            marker={String(index + 1)}
            title={languageContent.levelTitle(language.name, level.slug)}
            description={level.description}
          />
        ))}
        {language.skills.length > 0 && (
          <SectionCard
            href={`/${language.slug}/tips`}
            marker={languageContent.tips.marker}
            title={languageContent.tips.title}
            description={languageContent.tips.description}
          />
        )}
      </div>

      <p className="mt-8 text-center text-[0.9rem] text-muted">{languageContent.moreComing}</p>
    </>
  );
}
