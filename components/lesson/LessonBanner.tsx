import type { Language, Lesson } from "@/data/types";
import LanguageEmblem from "@/components/ui/LanguageEmblem";

type LessonBannerProps = {
  language: Language;
  lesson: Lesson;
};

// The coloured banner at the top of a lesson, with the gold line under it
export default function LessonBanner({ language, lesson }: LessonBannerProps) {
  return (
    <>
      <header className="relative overflow-hidden bg-(image:--lang-banner) px-8 pt-11 pb-8.5 text-center text-[#fffdf9] after:absolute after:inset-0 after:bg-[linear-gradient(120deg,rgba(255,255,255,0.08)_0%,transparent_45%)] max-sm:px-5 max-sm:pt-8.5 max-sm:pb-6.5">
        <LanguageEmblem
          slug={language.slug}
          fallback={language.nativeName}
          className="relative z-1 mb-3.5 gap-2.5 text-[1.8rem] leading-8.5"
          iconClassName="size-8.5 fill-[#fffdf9] opacity-95"
        />
        <p className="relative z-1 mb-2 text-[0.72rem] uppercase tracking-[0.35em] text-[rgba(255,253,249,0.85)]">
          {language.series.eyebrow}
        </p>
        <h1 className="relative z-1 text-[clamp(2rem,5vw,2.9rem)] font-bold leading-tight tracking-[0.03em] text-shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
          {lesson.title}
        </h1>
        <p className="relative z-1 mt-2.5 text-[1.05rem] font-light text-[rgba(255,253,249,0.9)]">
          {language.series.formatEpisode(lesson.episode)}
        </p>
      </header>
      <div className="h-0.75 bg-[linear-gradient(90deg,transparent,var(--gold),transparent)]" />
    </>
  );
}
