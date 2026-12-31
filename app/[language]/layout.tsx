import { allLanguages } from "@/data/content";
import { requireLanguage } from "@/lib/page-data";

// One set of pages per language, all built ahead of time (static export)
export function generateStaticParams() {
  return allLanguages.map((language) => ({ language: language.slug }));
}

// Any other /<slug> is a 404
export const dynamicParams = false;

export default async function LanguageLayout({ children, params }: LayoutProps<"/[language]">) {
  const language = requireLanguage((await params).language);

  return (
    // Marks the language's section: globals.css then switches the nav accent and the
    // background glow to the language's colour. "contents" keeps the page layout unchanged.
    <div data-language-section={language.slug} className="contents">
      {children}
    </div>
  );
}
