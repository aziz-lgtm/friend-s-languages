import type { Language, Lesson } from "@/data/types";
import TulipRow from "@/components/ui/TulipRow";
import Scene from "./Scene";
import { lessonContent } from "./content";

type LessonStoryProps = {
  language: Language;
  lesson: Lesson;
};

// All the scenes of a lesson, closed by a row of tulips
export default function LessonStory({ language, lesson }: LessonStoryProps) {
  const hasCards = lesson.scenes.some((scene) => scene.lines.some((line) => line.grammar.points));

  return (
    <div className="px-10 pt-9 pb-5 max-sm:px-4 max-sm:pt-7 max-sm:pb-3">
      {hasCards && (
        <div lang="en" className="mx-auto mb-7 max-w-130 text-center text-[0.88rem] leading-[1.6] text-soft-text">
          <p className="font-medium">{lessonContent.grammarHint}</p>
          <p>{lessonContent.grammarKey}</p>
        </div>
      )}
      {lesson.scenes.map((scene) => (
        <Scene key={scene.title} scene={scene} language={language} />
      ))}
      <TulipRow />
    </div>
  );
}
