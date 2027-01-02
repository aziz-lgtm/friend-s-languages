import type { Metadata } from "next";
import LanguageHero from "@/components/language/LanguageHero";
import { languageContent } from "@/components/language/content";
import UnitList from "@/components/level/UnitList";
import BackLink from "@/components/ui/BackLink";
import PageShell from "@/components/ui/PageShell";
import { requireLanguage, requireLevel } from "@/lib/page-data";

// One page per level of each language (the language comes from the parent layout)
export function generateStaticParams({ params }: { params: { language: string } }) {
  return requireLanguage(params.language).levels.map((level) => ({ level: level.slug }));
}

// Any other level is a 404
export const dynamicParams = false;

async function loadLevel(params: PageProps<"/[language]/[level]">["params"]) {
  const { language: languageSlug, level: levelSlug } = await params;
  const language = requireLanguage(languageSlug);
  return { language, level: requireLevel(language, levelSlug) };
}

export async function generateMetadata({ params }: PageProps<"/[language]/[level]">): Promise<Metadata> {
  const { language } = await loadLevel(params);
  return { title: `${languageContent.title(language.name)} — Koe`, description: language.description };
}

export default async function LevelPage({ params }: PageProps<"/[language]/[level]">) {
  const { language, level } = await loadLevel(params);

  return (
    <PageShell
      back={<BackLink href={`/${language.slug}`} label={languageContent.title(language.name)} />}
      footer={languageContent.footer(language.name)}
    >
      {/* Same heading as the language page, as on the old site */}
      <LanguageHero language={language} eyebrow={language.tagline} title={languageContent.title(language.name)} />
      <UnitList language={language} level={level} />
    </PageShell>
  );
}
