import type { Metadata } from "next";
import LanguageHero from "@/components/language/LanguageHero";
import SectionList from "@/components/language/SectionList";
import { languageContent } from "@/components/language/content";
import Footer from "@/components/ui/Footer";
import { requireLanguage } from "@/lib/page-data";

export async function generateMetadata({ params }: PageProps<"/[language]">): Promise<Metadata> {
  const language = requireLanguage((await params).language);
  return { title: `${languageContent.title(language.name)} — Koe` };
}

export default async function LanguagePage({ params }: PageProps<"/[language]">) {
  const language = requireLanguage((await params).language);

  return (
    <>
      <main className="mx-auto mt-6 mb-20 w-full max-w-page px-4">
        <LanguageHero language={language} />
        <SectionList language={language} />
      </main>
      <Footer>{languageContent.footer(language.name)}</Footer>
    </>
  );
}
