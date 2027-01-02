import type { Metadata } from "next";
import LanguageHero from "@/components/language/LanguageHero";
import { languageContent } from "@/components/language/content";
import SkillGrid from "@/components/tips/SkillGrid";
import { tipsContent } from "@/components/tips/content";
import BackLink from "@/components/ui/BackLink";
import PageShell from "@/components/ui/PageShell";
import { requireLanguage } from "@/lib/page-data";

export async function generateMetadata({ params }: PageProps<"/[language]/tips">): Promise<Metadata> {
  const language = requireLanguage((await params).language);
  return { title: `${tipsContent.title} — ${languageContent.title(language.name)}` };
}

export default async function TipsPage({ params }: PageProps<"/[language]/tips">) {
  const language = requireLanguage((await params).language);

  return (
    <PageShell
      back={<BackLink href={`/${language.slug}`} label={languageContent.title(language.name)} />}
      footer={languageContent.footer(language.name)}
    >
      <LanguageHero language={language} eyebrow={language.ui.tips} title={tipsContent.title} />
      <SkillGrid language={language} />
    </PageShell>
  );
}
