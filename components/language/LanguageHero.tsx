import type { Language } from "@/data/types";
import LanguageEmblem from "@/components/ui/LanguageEmblem";

type LanguageHeroProps = {
  language: Language;
  /** Small line above the title, in the language itself (e.g. "Türkçe Öğreniyorum") */
  eyebrow: string;
  title: string;
};

// The top of every page in a language's section: emblem, eyebrow and title
export default function LanguageHero({ language, eyebrow, title }: LanguageHeroProps) {
  return (
    <header className="pt-9 pb-7.5 text-center">
      <LanguageEmblem
        slug={language.slug}
        fallback={language.nativeName}
        className="mb-3.5 gap-2.5 text-[1.6rem] leading-7.5 text-lang"
        iconClassName="size-7.5 fill-lang opacity-90"
      />
      {/* lang makes the capitals follow the language's rules (Turkish i → İ) */}
      <p lang={language.code} className="mb-2 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-muted">
        {eyebrow}
      </p>
      <h1 className="mb-2 text-[clamp(1.8rem,5vw,2.5rem)] font-semibold tracking-[0.02em] text-lang-dark">
        {title}
      </h1>
    </header>
  );
}
