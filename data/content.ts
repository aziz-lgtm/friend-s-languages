import type { Language, Lesson, Level, Skill } from "./types";
import { turkish } from "./turkish";

// Full content for every language. Used at build time by the pages.
export const allLanguages: Language[] = [turkish];

export function getLanguage(slug: string): Language | undefined {
  return allLanguages.find((language) => language.slug === slug);
}

export function getLevel(language: Language, slug: string): Level | undefined {
  return language.levels.find((level) => level.slug === slug);
}

export function getLesson(level: Level, slug: string): Lesson | undefined {
  return level.lessons.find((lesson) => lesson.slug === slug);
}

export function getSkill(language: Language, slug: string): Skill | undefined {
  return language.skills.find((skill) => skill.slug === slug);
}

export function countLessons(language: Language): number {
  return language.levels.reduce((total, level) => total + level.lessons.length, 0);
}
