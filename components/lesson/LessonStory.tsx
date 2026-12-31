import type { Language, Lesson } from "@/data/types";
import TulipRow from "@/components/ui/TulipRow";
import Scene from "./Scene";

type LessonStoryProps = {
  language: Language;
  lesson: Lesson;
};

// All the scenes of a lesson, closed by a row of tulips
export default function LessonStory({ language, lesson }: LessonStoryProps) {
  return (
    <div className="px-10 pt-9 pb-5 max-sm:px-4 max-sm:pt-7 max-sm:pb-3">
      {lesson.scenes.map((scene) => (
        <Scene key={scene.title} scene={scene} language={language} />
      ))}
      <TulipRow />
    </div>
  );
}
