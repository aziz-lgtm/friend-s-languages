import CardStack from "@/components/language/CardStack";
import SectionCard from "@/components/language/SectionCard";
import type { Language, Level } from "@/data/types";
import { levelContent } from "./content";

type UnitListProps = {
  language: Language;
  level: Level;
};

// One card per lesson in the level, numbered from 1 in the level's own order.
// Built from the lesson data, so the list always matches the lessons that exist.
export default function UnitList({ language, level }: UnitListProps) {
  return (
    <CardStack>
      {level.lessons.map((lesson, index) => (
        <SectionCard
          key={lesson.slug}
          href={`/${language.slug}/${level.slug}/${lesson.slug}`}
          marker={String(index + 1)}
          title={levelContent.unitTitle(language.series.name, index + 1)}
          description={level.description}
        />
      ))}
    </CardStack>
  );
}
