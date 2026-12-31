import type { Lesson } from "@/data/types";
import RichText from "@/components/ui/RichText";

type LessonNoteProps = {
  note: Lesson["note"];
};

// The short introduction above the story, with its English translation
export default function LessonNote({ note }: LessonNoteProps) {
  return (
    <div className="mx-8 mt-6.5 rounded-md border-l-4 border-gold bg-soft px-5 py-4.5 text-[0.92rem] leading-[1.7] text-soft-text max-sm:mx-4 max-sm:mt-5.5">
      <RichText text={note.text} strongClassName="text-lang-dark" />
      <div lang="en" className="mt-1.5 text-[0.88rem] leading-[1.6] text-soft-text in-data-[english=hidden]:hidden">
        {note.translation}
      </div>
    </div>
  );
}
