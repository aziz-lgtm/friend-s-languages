import type { Metadata } from "next";
import { homeContent } from "@/components/home/content";
import LanguageHero from "@/components/language/LanguageHero";
import SectionList from "@/components/language/SectionList";
import { languageContent } from "@/components/language/content";
import BackLink from "@/components/ui/BackLink";
import PageShell from "@/components/ui/PageShell";
import { requireLanguage } from "@/lib/page-data";

export async function generateMetadata({ params }: PageProps<"/[language]">): Promise<Metadata> {
  const language = requireLanguage((await params).language);
  return { title: `${languageContent.title(language.name)} — Koe`, description: language.description };
}

export default async function LanguagePage({ params }: PageProps<"/[language]">) {
  const language = requireLanguage((await params).language);

  return (
    <PageShell
      back={<BackLink href="/" label={homeContent.name} />}
      footer={languageContent.footer(language.name)}
    >
      <LanguageHero language={language} eyebrow={language.tagline} title={languageContent.title(language.name)} />
      <SectionList language={language} />
    </PageShell>
  );
}
