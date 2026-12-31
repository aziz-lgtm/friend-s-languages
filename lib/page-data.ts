import { notFound } from "next/navigation";
import { getLanguage, getLesson, getLevel, getSkill } from "@/data/content";
import type { Language, Lesson, Level, Skill } from "@/data/types";

// Look up the content a route's params point to. A slug with no content shows the 404 page.

export function requireLanguage(slug: string): Language {
  return getLanguage(slug) ?? notFound();
}

export function requireLevel(language: Language, slug: string): Level {
  return getLevel(language, slug) ?? notFound();
}

export function requireLesson(level: Level, slug: string): Lesson {
  return getLesson(level, slug) ?? notFound();
}

export function requireSkill(language: Language, slug: string): Skill {
  return getSkill(language, slug) ?? notFound();
}
