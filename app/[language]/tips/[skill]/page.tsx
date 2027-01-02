import type { Metadata } from "next";
import LanguageHero from "@/components/language/LanguageHero";
import { languageContent } from "@/components/language/content";
import SkillTips from "@/components/tips/SkillTips";
import { tipsContent } from "@/components/tips/content";
import BackLink from "@/components/ui/BackLink";
import PageShell from "@/components/ui/PageShell";
import { requireLanguage, requireSkill } from "@/lib/page-data";

// One page per skill of each language (the language comes from the parent layout)
export function generateStaticParams({ params }: { params: { language: string } }) {
  return requireLanguage(params.language).skills.map((skill) => ({ skill: skill.slug }));
}

// Any other skill is a 404
export const dynamicParams = false;

async function loadSkill(params: PageProps<"/[language]/tips/[skill]">["params"]) {
  const { language: languageSlug, skill: skillSlug } = await params;
  const language = requireLanguage(languageSlug);
  return { language, skill: requireSkill(language, skillSlug) };
}

export async function generateMetadata({ params }: PageProps<"/[language]/tips/[skill]">): Promise<Metadata> {
  const { language, skill } = await loadSkill(params);
  return { title: `${tipsContent.pageTitle(skill.name)} — ${languageContent.title(language.name)}` };
}

export default async function SkillPage({ params }: PageProps<"/[language]/tips/[skill]">) {
  const { language, skill } = await loadSkill(params);

  return (
    <PageShell
      back={<BackLink href={`/${language.slug}/tips`} label={tipsContent.allTips} />}
      footer={languageContent.footer(language.name)}
    >
      <LanguageHero language={language} eyebrow={`${language.ui.tips} · ${skill.nativeName}`} title={skill.name} />
      <SkillTips language={language} skill={skill} />
    </PageShell>
  );
}
