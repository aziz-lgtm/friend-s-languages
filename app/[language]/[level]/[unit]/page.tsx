import type { Metadata } from "next";
import { languageContent } from "@/components/language/content";
import AudioPlayer from "@/components/lesson/AudioPlayer";
import EnglishToggle from "@/components/lesson/EnglishToggle";
import LessonBanner from "@/components/lesson/LessonBanner";
import LessonCounter from "@/components/lesson/LessonCounter";
import LessonNote from "@/components/lesson/LessonNote";
import LessonShell from "@/components/lesson/LessonShell";
import LessonStory from "@/components/lesson/LessonStory";
import { lessonContent } from "@/components/lesson/content";
import BackLink from "@/components/ui/BackLink";
import { requireLanguage, requireLesson, requireLevel } from "@/lib/page-data";
import { hasRecording } from "@/lib/recordings";

// One page per lesson: every level and unit of each language (the language comes from the parent layout)
export function generateStaticParams({ params }: { params: { language: string } }) {
  return requireLanguage(params.language).levels.flatMap((level) =>
    level.lessons.map((lesson) => ({ level: level.slug, unit: lesson.slug })),
  );
}

// Any other level or unit is a 404
export const dynamicParams = false;

async function loadLesson(params: PageProps<"/[language]/[level]/[unit]">["params"]) {
  const { language: languageSlug, level: levelSlug, unit } = await params;
  const language = requireLanguage(languageSlug);
  const level = requireLevel(language, levelSlug);
  return { language, level, lesson: requireLesson(level, unit) };
}

export async function generateMetadata({ params }: PageProps<"/[language]/[level]/[unit]">): Promise<Metadata> {
  const { language, lesson } = await loadLesson(params);
  return { title: lessonContent.pageTitle(language.series.name, lesson.episode, lesson.title) };
}

export default async function LessonPage({ params }: PageProps<"/[language]/[level]/[unit]">) {
  const { language, level, lesson } = await loadLesson(params);
  const audioSrc = lessonContent.audioSrc(language.slug, level.slug, lesson.audio);

  return (
    <LessonShell footer={language.series.footer} languageCode={language.code}>
      <LessonBanner language={language} lesson={lesson} />
      {/* No player until the lesson's recording has been added */}
      {hasRecording(audioSrc) && (
        <AudioPlayer src={audioSrc} label={language.ui.listen} unsupported={language.ui.audioUnsupported} />
      )}
      <EnglishToggle
        back={
          <BackLink
            href={`/${language.slug}/${level.slug}`}
            label={languageContent.levelTitle(language.name, level.slug)}
          />
        }
        intro={<LessonNote note={lesson.note} />}
      >
        <LessonStory language={language} lesson={lesson} />
      </EnglishToggle>
      <LessonCounter counterKey={lesson.counterKey} title={language.ui.counterTitle} />
    </LessonShell>
  );
}
